import api from "./api";

export const trainModel = async (datasetId) => {
    const { data } = await api.post(`/ml/train/${datasetId}`);
    return data;
};

export const predictSales = async (
    datasetId,
    year,
    month,
    day,
    quantity,
    discount
) => {
    const { data } = await api.get(`/ml/predict/${datasetId}`, {
        params: {
            year,
            month,
            day,
            quantity,
            discount
        }
    });

    return data;
};