import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { toast, Toaster } from "react-hot-toast";
import ExhibitorNavbar from "../../components/ExhibitorNavbar";

export default function ApplyExpo() {
  const [expos, setExpos] = useState([]);
  const [formData, setFormData] = useState({
    companyName: "",
    phone: "",
    expo: "",
  });

  // Load expos
  useEffect(() => {
    const loadExpos = async () => {
      try {
        const { data } = await api.get("/expos");
        setExpos(data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load expos");
      }
    };

    loadExpos();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.companyName || !formData.expo) {
      return toast.error("Please fill all required fields");
    }

    try {
      await api.post("/exhibitors/apply", formData);
      toast.success("Application submitted successfully");

      setFormData({
        companyName: "",
        phone: "",
        expo: "",
      });
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to apply");
    }
  };

  return (
    <div>
      <ExhibitorNavbar />
      <div className="p-4 max-w-xl mx-auto">
        <Toaster position="top-center" />

        <h2 className="text-2xl font-semibold mb-6">
          Apply for Expo
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-base-200 p-6 rounded-xl shadow-md space-y-4"
        >
          {/* Company Name */}
          <input
            type="text"
            name="companyName"
            placeholder="Company Name"
            className="input input-bordered w-full"
            value={formData.companyName}
            onChange={handleChange}
            required
          />

          {/* Phone */}
          <input
            type="text"
            name="phone"
            placeholder="Phone (optional)"
            className="input input-bordered w-full"
            value={formData.phone}
            onChange={handleChange}
          />

          {/* Expo Select */}
          <select
            name="expo"
            className="select select-bordered w-full"
            value={formData.expo}
            onChange={handleChange}
            required
          >
            <option value="">Select Expo</option>
            {expos.map((expo) => (
              <option key={expo._id} value={expo._id}>
                {expo.title}
              </option>
            ))}
          </select>

          {/* Submit */}
          <button type="submit" className="btn btn-primary w-full">
            Apply
          </button>
        </form>
      </div>
    </div>
  );
}