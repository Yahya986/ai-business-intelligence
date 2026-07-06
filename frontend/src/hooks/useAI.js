import { useState } from "react";
import { generateAIReport, chatWithAI } from "../api/ai";

export default function useAI() {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const report = async (datasetId) => {
        try {
            setLoading(true);
            const response = await generateAIReport(datasetId);
            return response.data;
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    const chat = async (datasetId, question) => {
        try {
            setLoading(true);
            const response = await chatWithAI(datasetId, question);
            return response.data;
        } catch (err) {
            setError(err);
        } finally {
            setLoading(false);
        }
    };

    return {
        report,
        chat,
        loading,
        error
    };
}