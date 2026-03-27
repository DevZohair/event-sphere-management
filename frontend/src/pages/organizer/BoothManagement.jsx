import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { toast, Toaster } from "react-hot-toast";
import OrganizerNavbar from "../../components/OrganizerNavbar";

function BoothManagement() {
  const [booths, setBooths] = useState([]);
  const [expos, setExpos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedBooth, setSelectedBooth] = useState(null);

  const [formData, setFormData] = useState({
    expo: "",
    boothNumber: "",
  });

  // Load booths & expos
  useEffect(() => {
    const loadData = async () => {
      try {
        const [boothRes, expoRes] = await Promise.all([
          api.get("/booths"),
          api.get("/expos"),
        ]);
        setBooths(boothRes.data);
        setExpos(expoRes.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Create booth
  const handleCreateBooth = async (e) => {
    e.preventDefault();
    if (!formData.expo || !formData.boothNumber) {
      return toast.error("Please select expo and enter booth number");
    }

    try {
      await api.post("/booths", formData);
      toast.success("Booth created successfully");
      setIsCreateModalOpen(false);
      setFormData({ expo: "", boothNumber: "" });
      const { data } = await api.get("/booths");
      setBooths(data);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to create booth");
    }
  };

  // Edit / Update booth
  const openEditModal = (booth) => {
    setSelectedBooth(booth);
    setFormData({
      expo: booth.expo?._id || "",
      boothNumber: booth.boothNumber,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateBooth = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/booths/${selectedBooth._id}`, formData);
      toast.success("Booth updated successfully");
      setIsEditModalOpen(false);
      const { data } = await api.get("/booths");
      setBooths(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update booth");
    }
  };

  // Delete booth
  const handleDeleteBooth = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booth?")) return;
    try {
      await api.delete(`/booths/${id}`);
      setBooths((prev) => prev.filter((b) => b._id !== id));
      toast.success("Booth deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete booth");
    }
  };

  return (
    <div>
      <OrganizerNavbar />
      <div className="p-4">
        <Toaster position="top-center" />

        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Booth Management</h2>
          <button
            className="btn btn-primary"
            onClick={() => {
              setFormData({ expo: "", boothNumber: "" });
              setIsCreateModalOpen(true);
            }}
          >
            Create Booth
          </button>
        </div>

        {loading ? (
          <p>Loading booths...</p>
        ) : booths.length === 0 ? (
          <p>No booths found.</p>
        ) : (
          <div className="grid grid-cols-4 md:grid-cols-6 gap-4">
            {booths.map((b) => (
              <div
                key={b._id}
                className="card glass relative bg-gradient-to-br from-indigo-50 to-indigo-100 border border-gray-200 rounded-xl p-4 cursor-pointer
                          shadow-lg hover:scale-105 hover:shadow-2xl transition-transform transition-shadow duration-300"
                onClick={() => openEditModal(b)}
              >
                <div className="text-center font-bold text-lg text-gray-800 mb-1">
                  {b.boothNumber}
                </div>
                <div className="text-center text-sm text-gray-600 truncate" title={b.expo?.title || "N/A"}>
                  {b.expo?.title || "N/A"}
                </div>

                <div className="absolute top-2 right-2 flex gap-1">
                  <button
                    className="btn btn-xs btn-error"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteBooth(b._id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create Modal */}
        {isCreateModalOpen && (
          <div className="modal modal-open">
            <div className="modal-box">
              <h3 className="text-lg font-bold mb-4">Create Booth</h3>
              <form className="space-y-3" onSubmit={handleCreateBooth}>
                <select
                  name="expo"
                  value={formData.expo}
                  onChange={handleChange}
                  className="select select-bordered w-full"
                  required
                >
                  <option value="">Select Expo</option>
                  {expos.map((expo) => (
                    <option key={expo._id} value={expo._id}>
                      {expo.title}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  name="boothNumber"
                  placeholder="Booth Number"
                  className="input input-bordered w-full"
                  value={formData.boothNumber}
                  onChange={handleChange}
                  required
                />

                <div className="flex justify-end gap-2 mt-4">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setIsCreateModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {isEditModalOpen && (
          <div className="modal modal-open">
            <div className="modal-box">
              <h3 className="text-lg font-bold mb-4">Update Booth</h3>
              <form className="space-y-3" onSubmit={handleUpdateBooth}>
                <select
                  name="expo"
                  value={formData.expo}
                  onChange={handleChange}
                  className="select select-bordered w-full"
                  required
                >
                  <option value="">Select Expo</option>
                  {expos.map((expo) => (
                    <option key={expo._id} value={expo._id}>
                      {expo.title}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  name="boothNumber"
                  placeholder="Booth Number"
                  className="input input-bordered w-full"
                  value={formData.boothNumber}
                  onChange={handleChange}
                  required
                />

                <div className="modal-action">
                  <button
                    type="button"
                    className="btn"
                    onClick={() => setIsEditModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Update
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BoothManagement;