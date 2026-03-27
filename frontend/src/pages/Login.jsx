import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../api/axios";
import { toast, Toaster } from "react-hot-toast";

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state?.resetSuccess) {
      toast.success("Password reset successful. Please login!");
      //clear the state so it doesn't show again
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const redirectByRole = (role) => {
    if (role === "organizer") navigate("/organizer");
    else if (role === "exhibitor") navigate("/exhibitor");
    else if (role === "attendee") navigate("/attendee");
  };

  // Redirect if user is already logged in
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      redirectByRole(storedUser.role);
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      return toast.error("Email and password are required");
    }

    setLoading(true);

    try {
      const { data } = await api.post("/login", {
        email: formData.email,
        password: formData.password,
      });

      toast.success(data.message || "Login successful");

      // ✅ Combine user info with token
      const userWithToken = { ...data.user, token: data.token };

      // store in localStorage or sessionStorage
      if (formData.remember) {
        localStorage.setItem("user", JSON.stringify(userWithToken));
      } else {
        sessionStorage.setItem("user", JSON.stringify(userWithToken));
      }

      // Redirect based on role
      redirectByRole(data.user.role);
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Server error, try again");
    }

    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="card shadow-lg w-full max-w-md">
        <div className="card-body">
          <h2 className="text-2xl font-semibold text-center mb-4">Login</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-control w-full">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="input input-bordered w-full"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="remember"
                  className="checkbox"
                  checked={formData.remember}
                  onChange={handleChange}
                />
                Remember me
              </label>
              <Link to="/forgot-password" className="link link-primary">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className={`btn btn-primary w-full mt-2 ${loading ? "loading" : ""}`}
              disabled={loading}
            >
              Login
            </button>
          </form>

          <p className="text-sm text-center mt-4">
            Don't have an account?{" "}
            <Link to="/register" className="link link-primary">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}