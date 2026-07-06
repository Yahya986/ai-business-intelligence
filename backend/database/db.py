import sqlite3
from pathlib import Path

from services.data_cleaning import load_data

DB_PATH = Path(__file__).parent / "superstore.db"


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database():

    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS datasets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filename TEXT NOT NULL,
        filepath TEXT NOT NULL,
        rows_count INTEGER,
        columns_count INTEGER,
        uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        status TEXT DEFAULT 'ACTIVE'
    )
    """)

    cursor.execute("""
    CREATE TABLE IF NOT EXISTS jobs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        dataset_id INTEGER NOT NULL,
        status TEXT NOT NULL,
        progress INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    conn.commit()

    df = load_data()

    df.to_sql(
        "orders",
        conn,
        if_exists="replace",
        index=False
    )

    conn.commit()
    conn.close()


def fetch_all(query, params=()):

    conn = get_connection()

    cursor = conn.cursor()
    cursor.execute(query, params)

    rows = cursor.fetchall()

    conn.close()

    return [dict(row) for row in rows]


def fetch_one(query, params=()):

    result = fetch_all(query, params)

    if not result:
        return None

    return result[0]


def execute(query, params=()):

    conn = get_connection()

    cursor = conn.cursor()
    cursor.execute(query, params)

    conn.commit()

    lastrowid = cursor.lastrowid

    conn.close()

    return lastrowid


def execute_query(query):
    return fetch_all(query)


def reset_autoincrement_sequence(table_name):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "DELETE FROM sqlite_sequence WHERE name = ?",
        (table_name,)
    )
    conn.commit()
    conn.close()


def reset_sequence_if_empty(table_name):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(f"SELECT COUNT(*) FROM {table_name}")
    count = cursor.fetchone()[0]
    if count == 0:
        cursor.execute(
            "DELETE FROM sqlite_sequence WHERE name = ?",
            (table_name,)
        )
    conn.commit()
    conn.close()


def register_dataset(
    filename,
    filepath,
    rows_count,
    columns_count
):

    return execute(
        """
        INSERT INTO datasets
        (
            filename,
            filepath,
            rows_count,
            columns_count
        )
        VALUES (?, ?, ?, ?)
        """,
        (
            filename,
            filepath,
            rows_count,
            columns_count
        )
    )


def get_all_datasets():

    return fetch_all(
        """
        SELECT *
        FROM datasets
        ORDER BY uploaded_at DESC
        """
    )


def get_dataset(dataset_id):

    return fetch_one(
        """
        SELECT *
        FROM datasets
        WHERE id = ?
        """,
        (dataset_id,)
    )


def delete_dataset(dataset_id):
    execute(
        """
        DELETE FROM datasets
        WHERE id = ?
        """,
        (dataset_id,)
    )
    reset_sequence_if_empty("datasets")


def reset_datasets():
    execute("DELETE FROM datasets")
    reset_autoincrement_sequence("datasets")


def delete_job(job_id):
    execute(
        """
        DELETE FROM jobs
        WHERE id = ?
        """,
        (job_id,)
    )
    reset_sequence_if_empty("jobs")


def reset_jobs():
    execute("DELETE FROM jobs")
    reset_autoincrement_sequence("jobs")