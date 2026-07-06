import api from "./api";

export const runPipeline = async (datasetId) => {
    const { data } = await api.post(`/pipeline/run/${datasetId}`);
    return data;
};

export const getPipelineStatus = async (jobId) => {
    const { data } = await api.get(`/pipeline/status/${jobId}`);
    return data;
};