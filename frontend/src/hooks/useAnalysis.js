import { useEffect, useState } from "react";
import { getDatasetAnalysis } from "../api/datasets";

export default function useAnalysis(datasetId) {
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!datasetId) return;

        const fetchAnalysis = async () => {
            try {
                setLoading(true);
                const response = await getDatasetAnalysis(datasetId);
                setAnalysis(response.data);
            } catch (err) {
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAnalysis();
    }, [datasetId]);

    return { analysis, loading, error };
}