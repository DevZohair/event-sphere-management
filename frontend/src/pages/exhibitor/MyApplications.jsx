import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import { toast, Toaster } from "react-hot-toast";
import ExhibitorNavbar from "../../components/ExhibitorNavbar";

export default function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          return toast.error("Please login first");
        }

        const { data } = await api.get("/exhibitors/my", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setApplications(data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch applications");
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusBadge = (status) => {
    if (status === "approved") return "badge badge-success";
    if (status === "rejected") return "badge badge-error";
    return "badge badge-warning";
  };

  const handleDeleteApplication = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?")) return;

    try {
      await api.delete(`/exhibitors/${id}`);

      // remove from UI
      setApplications((prev) => prev.filter((app) => app._id !== id));

      toast.success("Application deleted");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete application");
    }
  };

  return (
    <div>
      <ExhibitorNavbar />
      <Toaster position="top-center" />

      <div className="p-4 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">
          My Applications
        </h2>

        {/* Loading */}
        {loading && (
          <div className="text-center mt-10">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        )}

        {/* No Data */}
        {!loading && applications.length === 0 && (
          <p className="text-center text-gray-400 mt-10">
            No applications found
          </p>
        )}

        {/* Applications */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {applications.map((app) => {
            // Expo deleted case
            if (!app.expo) {
              return (
                <div
                  key={app._id}
                  className="bg-red-100 border border-red-300 p-5 rounded-xl shadow"
                >
                  <h3 className="text-lg font-bold text-red-600 mb-2">
                    Expo Cancelled
                  </h3>

                  <p className="text-sm text-gray-600 mb-3">
                    {app.companyName}
                  </p>

                  <div className="mb-3">
                    <span className="badge badge-error">
                      Cancelled
                    </span>
                  </div>

                  <p className="text-sm text-gray-500 mb-4">
                    This expo has been removed by the organizer.
                  </p>

                  {/* ✅ DELETE BUTTON */}
                  <button
                    onClick={() => handleDeleteApplication(app._id)}
                    className="btn btn-sm btn-error w-full"
                  >
                    Delete Application
                  </button>
                </div>
              );
            }

            // ✅ Normal case
            return (
              <div
                key={app._id}
                className="bg-base-200 p-5 rounded-xl shadow hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-lg font-bold mb-2">
                  {app.expo.title}
                </h3>

                <p className="text-sm text-gray-400 mb-3">
                  {app.companyName}
                </p>

                <div className="mb-3">
                  <span className={getStatusBadge(app.status)}>
                    {app.status}
                  </span>
                </div>

                <div className="text-sm">
                  <span className="font-medium">Booth:</span>{" "}
                  {app.booth?.boothNumber || (
                    <span className="text-gray-400">
                      Not Assigned
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}