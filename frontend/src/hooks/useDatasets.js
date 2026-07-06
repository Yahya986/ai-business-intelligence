import { useCallback, useEffect, useState } from "react";
import { getDatasets } from "../api/datasets";

export default function useDatasets() {
    const [datasets, setDatasets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchDatasets = useCallback(async () => {
        try {
            setLoading(true);
            const response = await getDatasets();
            setDatasets(response.data);
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchDatasets();
    }, [fetchDatasets]);

    return { datasets, loading, error, refetch: fetchDatasets };
}