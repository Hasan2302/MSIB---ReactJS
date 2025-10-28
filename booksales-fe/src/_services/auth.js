import API from "../config/api";
import { jwtDecode } from "jwt-decode";

export const login = async ({ email, password }) => {
  try {
    const { data } = await API.post("/login", { email, password });
    return data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};

export const register = async ({ name, email, username, password, password_confirmation }) => {
  try {
    const { data } = await API.post("/register", {
      name,
      email,
      username,
      password,
      password_confirmation
    });
    if (data.token) {
      localStorage.setItem("auth_token", data.token);
      localStorage.setItem("user_role", data.role ?? "user");
    }
    return data;
  } catch (error) {
    console.error("Register error:", error);
    throw error;
  }
};

export const logout = async (token) => {
  if (!token) return;

  try {
    await API.post(
      "/logout",
      { token },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch (error) {
    console.warn("Logout API failed (safe to ignore):", error);
  }
};

export const decodeToken = (token) => {
  if (!token) {
    return { success: false, message: "No token", data: null };
  }

  try {
    const decoded = jwtDecode(token);
    const currentTime = Date.now() / 1000;

    if (decoded.exp && decoded.exp < currentTime) {
      return { success: false, message: "Token expired", data: null };
    }

    return { success: true, message: "Valid", data: decoded };
  } catch (error) {
    return { success: false, message: error.message, data: null };
  }
};