import api from "./api";

export const generateAIReport = async (datasetId) => {
    const { data } = await api.post("/ai/report", {
        dataset_id: datasetId
    });

    return data;
};

export const chatWithAI = async (datasetId, question) => {
    const { data } = await api.post("/ai/chat", {
        dataset_id: datasetId,
        question
    });

    return data;
};