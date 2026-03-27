import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { toast, Toaster } from "react-hot-toast";
import OrganizerNavbar from "../../components/OrganizerNavbar";

export default function OrganizerExhibitorManagement() {
  const [applications, setApplications] = useState([]);
  const [booths, setBooths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);
  const [updateData, setUpdateData] = useState({ status: "", booth: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [appsRes, boothsRes] = await Promise.all([
          api.get("/exhibitors"),
          api.get("/booths"),
        ]);
        setApplications(appsRes.data);
        setBooths(boothsRes.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const openModal = (app) => {
    setSelectedApp(app);
    setUpdateData({
      status: app.status,
      booth: app.booth?._id || "",
    });
    setIsModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put(`/exhibitors/${selectedApp._id}`, updateData);
      // Update state locally
      setApplications((prev) =>
        prev.map((app) => (app._id === selectedApp._id ? data : app))
      );
      toast.success("Application updated");
      setIsModalOpen(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update application");
    }
  };

  return (
    <div>
      <OrganizerNavbar />
      <Toaster position="top-center" />

      <div className="p-4 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Exhibitor Management</h2>

        {loading ? (
          <p>Loading applications...</p>
        ) : applications.length === 0 ? (
          <p>No applications found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th>Expo</th>
                  <th>Company</th>
                  <th>Status</th>
                  <th>Booth</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app._id}>
                    <td>{app.expo?.title || "N/A"}</td>
                    <td>{app.companyName}</td>
                    <td>{app.status}</td>
                    <td>{app.booth?.boothNumber || "Not Assigned"}</td>
                    <td className="flex justify-center gap-2">
                      <button
                        className="btn btn-sm btn-info"
                        onClick={() => openModal(app)}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Edit Modal */}
        {isModalOpen && (
          <div className="modal modal-open">
            <div className="modal-box">
              <h3 className="text-lg font-bold mb-4">Update Application</h3>
              <form className="space-y-3" onSubmit={handleUpdate}>
                <select name="status" className="select select-bordered w-full" value={updateData.status}
                  onChange={(e) =>
                    setUpdateData({ ...updateData, status: e.target.value })
                  }
                  required
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>

                <select
                  name="booth"
                  className="select select-bordered w-full"
                  value={updateData.booth}
                  onChange={(e) =>
                    setUpdateData({ ...updateData, booth: e.target.value })
                  }
                  disabled={updateData.status === "rejected"} // disable if status is rejected
                >
                  <option value="">Not Assigned</option>
                  {booths
                    .filter((b) => b.expo?._id === selectedApp.expo?._id)
                    .map((b) => (
                      <option key={b._id} value={b._id}>
                        {b.boothNumber}
                      </option>
                    ))}
                </select>

                <div className="flex justify-end gap-2 mt-4">
                  <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn btn-primary">Update</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}