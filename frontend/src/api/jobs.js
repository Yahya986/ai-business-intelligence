import api from "./api";

export const getJobs = async () => {
    const { data } = await api.get("/jobs");
    return data;
};

export const getJob = async (jobId) => {
    const { data } = await api.get(`/jobs/${jobId}`);
    return data;
};

export const deleteJob = async (jobId) => {
    const { data } = await api.delete(`/jobs/${jobId}`);
    return data;
};

export const resetJobs = async () => {
    const { data } = await api.delete("/jobs/reset");
    return data;
};