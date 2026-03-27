import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { toast, Toaster } from "react-hot-toast";
import OrganizerNavbar from "../../components/OrganizerNavbar";

function BoothManagement() {
  const [booths, setBooths] = useState([]);
  const [expos, setExpos] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedBooth, setSelectedBooth] = useState(null);

  // Form state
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

  // ---------------- CREATE ----------------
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

    // <-- REFRESH booths from server to get populated expo
    const { data } = await api.get("/booths");
    setBooths(data);
  } catch (err) {
    console.error(err);
    toast.error(err.response?.data?.message || "Failed to create booth");
  }
};

  // ---------------- DELETE ----------------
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

  // ---------------- EDIT ----------------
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

    // <-- REFRESH booths to get populated expo
    const { data } = await api.get("/booths");
    setBooths(data);
  } catch (err) {
    console.error(err);
    toast.error("Failed to update booth");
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
                setFormData({
                expo: "",
                boothNumber: "",
                });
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
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Booth Number</th>
                <th>Expo</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {booths.map((b) => (
                <tr key={b._id}>
                  <td>{b.boothNumber}</td>
                  <td>{b.expo?.title || "N/A"}</td>
                  <td className="flex justify-center gap-2">
                    <button
                      className="btn btn-sm btn-info"
                      onClick={() => openEditModal(b)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-sm btn-error"
                      onClick={() => handleDeleteBooth(b._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* -------- Create Modal -------- */}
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

      {/* -------- Edit Modal -------- */}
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