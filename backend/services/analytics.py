from services.dataset_manager import load_dataset


def get_dashboard_data(dataset_id: int):
    _, df = load_dataset(dataset_id)

    if df is None:
        return None

    return {
        "kpis": {
            "total_sales": round(df["Sales"].sum(), 2),
            "total_profit": round(df["Profit"].sum(), 2),
            "total_orders": int(df["Order ID"].nunique()),
            "customers": int(df["Customer ID"].nunique()),
            "products": int(df["Product ID"].nunique())
        },
        "sales_by_region": (
            df.groupby("Region")["Sales"]
            .sum()
            .round(2)
            .to_dict()
        ),
        "profit_by_category": (
            df.groupby("Category")["Profit"]
            .sum()
            .round(2)
            .to_dict()
        ),
        "top_products": (
            df.groupby("Product Name")["Sales"]
            .sum()
            .sort_values(ascending=False)
            .head(10)
            .round(2)
            .to_dict()
        )
    }