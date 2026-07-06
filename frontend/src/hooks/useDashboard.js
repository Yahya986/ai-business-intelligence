import { useEffect, useState } from "react";
import { getDashboard } from "../api/dashboard";

export default function useDashboard(datasetId) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!datasetId) return;

        const fetchDashboard = async () => {
            try {
                setLoading(true);
                const response = await getDashboard(datasetId);
                setData(response.data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, [datasetId]);

    return { data, loading, error };
}