import api from "./api";

export const getDashboard = async (datasetId) => {
    const { data } = await api.get(`/dashboard/${datasetId}`);
    return data;
};