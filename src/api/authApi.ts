import axiosInstance from "./axios";

export const loginUser = async (
  payload: {
    userId: string;
    password: string;
  }
) => {
  const response = await axiosInstance.post(
    "/auth/login",
    payload
  );

  return response.data;
};