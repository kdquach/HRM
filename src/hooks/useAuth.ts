import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { RootState } from "../store";
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
} from "../store/slices/authSlice";
import { authAPI } from "../api/auth";
import { showSuccess, showError } from "../utils/helpers";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const login = async (username: string, password: string) => {
    try {
      dispatch(loginStart());
      const { user, token } = await authAPI.login(username, password);
      localStorage.setItem("token", token);
      dispatch(loginSuccess(user));
      showSuccess("Login successful!");

      // Redirect based on role
      if (user.role === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      const message = error.response?.data?.message || "Login failed";
      dispatch(loginFailure(message));
      showError(message);
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      localStorage.removeItem("token");
      dispatch(logout());
      navigate("/login");
      showSuccess("Logged out successfully!");
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      // Even if logout fails on server, clear local state
      localStorage.removeItem("token");
      dispatch(logout());
      navigate("/login");
    }
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    logout: handleLogout,
  };
};
