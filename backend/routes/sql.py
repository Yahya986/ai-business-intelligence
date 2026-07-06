from fastapi import APIRouter

from database.db import execute_query

router = APIRouter(
    prefix="/sql",
    tags=["SQL"]
)


@router.get("/top-customers")
def top_customers():
    query = """
    SELECT
        [Customer Name],
        ROUND(SUM(Sales), 2) AS TotalSales
    FROM orders
    GROUP BY [Customer Name]
    ORDER BY TotalSales DESC
    LIMIT 10
    """

    return {
        "success": True,
        "data": execute_query(query),
        "message": "Top customers fetched successfully."
    }


@router.get("/top-states")
def top_states():
    query = """
    SELECT
        [State/Province],
        ROUND(SUM(Profit), 2) AS Profit
    FROM orders
    GROUP BY [State/Province]
    ORDER BY Profit DESC
    LIMIT 10
    """

    return {
        "success": True,
        "data": execute_query(query),
        "message": "Top states fetched successfully."
    }