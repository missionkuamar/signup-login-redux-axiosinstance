import { axiosInstance } from "../utils/axiosInstance";


export const registerUser = async (userData) => {
    try {
        console.log(userData);
        const response = await axiosInstance.post(`/api/v1/user/register`, userData);
        console.log(response);
        if (response.status === 200) {
            return response.data;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}


export const loginUser = async (userData) => {
    try {
        console.log(userData);
        const responser = await axiosInstance.post(`/api/v1/user/login`, userData);
        console.log(responser);
        if (responser.status === 200) {
            return responser.data;
        }
    } catch (error) {
        console.log(error);
        throw error;
    }
}