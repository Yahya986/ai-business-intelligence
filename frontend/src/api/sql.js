import api from "./api";

export const getTopCustomers = async () => {
    const { data } = await api.get("/sql/top-customers");
    return data;
};

export const getTopStates = async () => {
    const { data } = await api.get("/sql/top-states");
    return data;
};