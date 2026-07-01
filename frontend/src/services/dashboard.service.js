import api from "../api/axios";

export const getStats = async () => {

    const response = await api.get("/dashboard/stats");

    return response.data;

};

export const getAnalytics = async () => {

    const response = await api.get("/dashboard/analytics");

    return response.data;

};