import api from "./api";

export const getDatasets = async () => {
    const { data } = await api.get("/datasets");
    return data;
};

export const getDataset = async (datasetId) => {
    const { data } = await api.get(`/datasets/${datasetId}`);
    return data;
};

export const getDatasetAnalysis = async (datasetId) => {
    const { data } = await api.get(`/datasets/${datasetId}/analysis`);
    return data;
};

export const deleteDataset = async (datasetId) => {
    const { data } = await api.delete(`/datasets/${datasetId}`);
    return data;
};

export const resetDatasets = async () => {
    const { data } = await api.delete("/datasets/reset");
    return data;
};