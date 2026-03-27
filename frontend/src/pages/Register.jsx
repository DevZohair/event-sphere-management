import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
import api from '../api/axios'
import { Toaster, toast } from "react-hot-toast";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (formData.password !== formData.confirmPassword) {
      return toast.error("Passwords do not match");
    }
    if (!formData.role) {
      return toast.error("Please select your role");
    }

    setLoading(true);

    try {
      const { data } = await api.post("/register", {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      toast.success(data.message || "Registered successfully");

      // Redirect based on role
      navigate("/login");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Server error, try again"
      );
    }

    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Toaster position="top-center" reverseOrder={false} />
      <div className="card shadow-lg w-full max-w-3xl">
        <div className="card-body">
          <h2 className="text-2xl font-semibold text-center mb-2">Register</h2>
          <p className="text-center text-gray-500 mb-6">
            Join Event Sphere and manage or attend events with ease
          </p>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
            {/* Left Column */}
            <div className="space-y-4">
              <div className="form-control w-full">
                <label className="label"><span className="label-text">Full Name</span></label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  className="input input-bordered w-full"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-control w-full">
                <label className="label"><span className="label-text">Email</span></label>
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
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div className="form-control w-full">
                <label className="label"><span className="label-text">Password</span></label>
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

              <div className="form-control w-full">
                <label className="label"><span className="label-text">Confirm Password</span></label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  className="input input-bordered w-full"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Full width Role select */}
            <div className="md:col-span-2">
              <div className="form-control w-full">
                <label className="label"><span className="label-text">Who are you?</span></label>
                <select
                  name="role"
                  className="select select-bordered w-full"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select your role</option>
                  <option value="organizer">Organizer</option>
                  <option value="exhibitor">Exhibitor</option>
                  <option value="attendee">Attendee</option>
                </select>
              </div>
            </div>

            {/* Full width submit button */}
            <div className="md:col-span-2 mt-2">
              <button
                type="submit"
                className={`btn btn-primary w-full ${loading ? "loading" : ""}`}
                disabled={loading}
              >
                Register
              </button>
            </div>
          </form>

          <p className="text-sm text-center mt-4 md:mt-6">
            Already have an account?{' '}
            <Link to="/login" className="link link-primary">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}