import os
import numpy as np
import pandas as pd

from services.dataset_manager import load_dataset


def generate_data_quality(df):

    total_cells = df.shape[0] * df.shape[1]

    missing = int(df.isnull().sum().sum())

    duplicates = int(df.duplicated().sum())

    completeness = round(
        ((total_cells - missing) / total_cells) * 100,
        2
    )

    score = round(
        max(0, completeness - (duplicates * 0.2)),
        2
    )

    return {
        "score": score,
        "completeness": completeness,
        "missing_values": missing,
        "duplicate_rows": duplicates
    }


def generate_numeric_summary(df):

    numeric = df.select_dtypes(include=np.number)

    if numeric.empty:
        return {}

    return numeric.describe().round(2).to_dict()


def generate_correlation(df):

    numeric = df.select_dtypes(include=np.number)

    if numeric.empty:
        return {}

    return numeric.corr().round(2).to_dict()


def generate_executive_summary(df):

    summary = {}

    if "Sales" in df.columns:

        summary["total_sales"] = round(float(df["Sales"].sum()), 2)
        summary["average_sales"] = round(float(df["Sales"].mean()), 2)
        summary["largest_sale"] = round(float(df["Sales"].max()), 2)

    if "Profit" in df.columns:

        total_profit = float(df["Profit"].sum())

        summary["total_profit"] = round(total_profit, 2)

        if "Sales" in df.columns:

            total_sales = float(df["Sales"].sum())

            margin = (total_profit / total_sales) * 100

            summary["profit_margin"] = round(margin, 2)

    if "Region" in df.columns and "Sales" in df.columns:

        sales_by_region = df.groupby("Region")["Sales"].sum()

        summary["best_region"] = sales_by_region.idxmax()
        summary["worst_region"] = sales_by_region.idxmin()

    if "Category" in df.columns and "Profit" in df.columns:

        profit_by_category = df.groupby("Category")["Profit"].sum()

        summary["best_category"] = profit_by_category.idxmax()
        summary["worst_category"] = profit_by_category.idxmin()

    if "Customer Name" in df.columns and "Sales" in df.columns:

        customer_sales = df.groupby("Customer Name")["Sales"].sum()

        summary["top_customer"] = customer_sales.idxmax()

    return summary


def generate_business_insights(df):

    insights = []

    if "Region" in df.columns and "Sales" in df.columns:

        sales = df.groupby("Region")["Sales"].sum()

        best = sales.idxmax()

        percentage = (sales.max() / sales.sum()) * 100

        insights.append(
            f"{best} contributes {percentage:.1f}% of total sales."
        )

    if "Category" in df.columns and "Profit" in df.columns:

        profits = df.groupby("Category")["Profit"].sum()

        insights.append(
            f"{profits.idxmax()} is the most profitable category."
        )

        insights.append(
            f"{profits.idxmin()} is the least profitable category."
        )

    if "Discount" in df.columns and "Profit" in df.columns:

        correlation = df["Discount"].corr(df["Profit"])

        if correlation < -0.2:
            insights.append(
                "Higher discounts appear to reduce profitability."
            )

    return insights


def recommend_visualizations(df):

    charts = []

    if "Region" in df.columns:
        charts.append("Sales by Region")

    if "Category" in df.columns:
        charts.append("Profit by Category")

    if "Order Date" in df.columns:
        charts.append("Monthly Sales Trend")

    if "Discount" in df.columns and "Profit" in df.columns:
        charts.append("Discount vs Profit Scatter")

    if "Customer Name" in df.columns:
        charts.append("Top 10 Customers")

    return charts


def generate_eda(dataset_id: int):

    dataset, df = load_dataset(dataset_id)

    if df is None:

        return {
            "success": False,
            "message": "Dataset not found."
        }

    return {

        "success": True,

        "dataset": dataset["filename"],

        "rows": len(df),

        "columns": len(df.columns),

        "data_quality": generate_data_quality(df),

        "executive_summary": generate_executive_summary(df),

        "business_insights": generate_business_insights(df),

        "recommended_visualizations": recommend_visualizations(df),

        "numeric_summary": generate_numeric_summary(df),

        "correlation_matrix": generate_correlation(df)
    }