import React, { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      return toast.error("Email is required");
    }

    try {
      await api.post("/forgot-password", { email });

      toast.success("Check your email for reset link");
    } catch (err) {
      toast.error(err.response?.data?.message || "Server error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="card shadow-lg w-full max-w-md">
        <div className="card-body">

          <h2 className="text-2xl font-semibold text-center mb-4">
            Forgot Password
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button className="btn btn-primary w-full">
              Send Reset Link
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;