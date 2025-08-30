import apiClient from "./client";
import { User } from "../types";

export const authAPI = {
  login: async (
    username: string,
    password: string
  ): Promise<{ user: User; token: string }> => {
    // Dùng query params để tìm user
    const response = await apiClient.get("/users", {
      params: {
        username,
        password,
      },
    });

    const users = response.data;

    if (!users || users.length === 0) {
      throw new Error("Invalid username or password");
    }

    const user = users[0]; // Lấy user đầu tiên match
    return {
      user,
      token: "fake-jwt-token",
    };
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get("/users/1"); // Get first user for demo
    return response.data;
  },

  logout: async (): Promise<void> => {
    return Promise.resolve();
  },
};
