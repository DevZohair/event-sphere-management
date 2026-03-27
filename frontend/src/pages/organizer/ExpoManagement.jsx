import React, { useEffect, useState } from "react";
import api from "../../api/axios";
import {toast, Toaster} from "react-hot-toast";
import OrganizerNavbar from "../../components/OrganizerNavbar";

function ExpoManagement() {
  const [expos, setExpos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedExpo, setSelectedExpo] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
    theme: null,
  });

  const [preview, setPreview] = useState(null);

useEffect(() => {
  const loadExpos = async () => {
    try {
      const { data } = await api.get("/expos");
      setExpos(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch expos");
    } finally {
      setLoading(false);
    }
  };

  loadExpos();
}, []);

const handleChange = (e) => {
  const { name, value, files } = e.target;

  if (name === "theme") {
    const file = files[0];
    setFormData({ ...formData, theme: file });
    setPreview(URL.createObjectURL(file)); // preview
  } else {
    setFormData({ ...formData, [name]: value });
  }
};

const handleCreateExpo = async (e) => {
  e.preventDefault();

  if (!formData.title || !formData.date || !formData.location || !formData.theme) {
    return toast.error("Please fill all required fields");
  }

  try {
    const form = new FormData();
    form.append("title", formData.title);
    form.append("date", formData.date);
    form.append("location", formData.location);
    form.append("description", formData.description);
    form.append("theme", formData.theme); // file

    await api.post("/expos", form, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    toast.success("Expo created successfully");

    setIsModalOpen(false);
    setFormData({
      title: "",
      date: "",
      location: "",
      description: "",
      theme: null,
    });
    setPreview(null);

    const { data } = await api.get("/expos");
    setExpos(data);

  } catch (err) {
    console.error(err);
    toast.error(err.response?.data?.message || "Failed to create expo");
  }
};

const handleDeleteExpo = async (id) => {
  if (!window.confirm("Are you sure you want to delete this expo?")) return;

  try {
    await api.delete(`/expos/${id}`);

    setExpos((prev) => prev.filter((expo) => expo._id !== id));

    toast.success("Expo deleted successfully");
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete expo");
  }
};

const openEditModal = (expo) => {
  setSelectedExpo(expo);

  setFormData({
    title: expo.title,
    date: expo.date ? expo.date.split("T")[0] : "",
    location: expo.location,
    description: expo.description || "",
    theme: null, // IMPORTANT: reset file
  });

  // ✅ show existing image
  setPreview(
    expo.theme ? `http://localhost:5000${expo.theme}` : null
  );

  setIsEditModalOpen(true);
};

const handleUpdateExpo = async (e) => {
  e.preventDefault();

  try {
    const form = new FormData();
    form.append("title", formData.title);
    form.append("date", formData.date);
    form.append("location", formData.location);
    form.append("description", formData.description);

    if (formData.theme instanceof File) {
      form.append("theme", formData.theme);
    }

    await api.put(`/expos/${selectedExpo._id}`, form, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    toast.success("Expo updated successfully");
    setIsEditModalOpen(false);
    setPreview(null);

    const { data } = await api.get("/expos");
    setExpos(data);

  } catch (err) {
    console.error(err);
    toast.error("Failed to update expo");
  }
};

  return (
    <div>
      <OrganizerNavbar />
    <div className="p-4">
        <Toaster position="top-center" />

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Expo Management</h2>
            <button className="btn btn-primary" onClick={() => {
              setFormData({title: "", date: "", location: "", description: "", theme: null,});
              setIsModalOpen(true);
            }}
            >
            Create Expo
            </button>
      </div>

      {loading ? (
        <p>Loading expos...</p>
      ) : expos.length === 0 ? (
        <p>No expos found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full">
            <thead>
              <tr>
                <th>Title</th>
                <th>Date</th>
                <th>Location</th>
                <th>Theme</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {expos.map((expo) => (
                <tr key={expo._id}>
                  <td>{expo.title}</td>
                  <td>
                    {expo.date
                      ? new Date(expo.date).toLocaleDateString()
                      : ""}
                  </td>
                  <td>{expo.location}</td>
                  <td>
                    {expo.theme ? (
                      <img
                        src={`http://localhost:5000${expo.theme}`}
                        alt="theme"
                        className="w-20 h-14 object-cover rounded"
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td className="flex justify-center gap-2">
                    <button className="btn btn-sm btn-info" onClick={() => openEditModal(expo)}>Edit</button>
                    <button className="btn btn-sm btn-error" onClick={() => handleDeleteExpo(expo._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="text-lg font-bold mb-4">
              Create New Expo
            </h3>
            <form className="space-y-3" onSubmit={handleCreateExpo}>
              <input type="text" name="title" placeholder="Title" className="input input-bordered w-full" value={formData.title} onChange={handleChange} required/>
              <input type="date" name="date" className="input input-bordered w-full" value={formData.date} onChange={handleChange} required/>
              <input type="text" name="location" placeholder="Location" className="input input-bordered w-full" value={formData.location} onChange={handleChange} required/>
              <input type="file" accept="image/*" name="theme" placeholder="Theme" className="file-input file-input-bordered w-full" onChange={handleChange} required/>
              <textarea name="description" placeholder="Description" className="textarea textarea-bordered w-full" value={formData.description} onChange={handleChange}/>
              <div className="flex justify-end gap-2 mt-4">
                <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

        {isEditModalOpen && (
        <div className="modal modal-open">
            <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Update Expo</h3>
            <form className="space-y-3" onSubmit={handleUpdateExpo}>
                <input type="text" name="title" placeholder="Title" className="input input-bordered w-full" value={formData.title} onChange={handleChange} required/>
                <input type="date" name="date" className="input input-bordered w-full" value={formData.date} onChange={handleChange} required/>
                <input type="text" name="location" placeholder="Location" className="input input-bordered w-full" value={formData.location} onChange={handleChange} required/>
                <input type="file" accept="image/*" name="theme" placeholder="Theme" className="file-input file-input-bordered w-full" onChange={handleChange} />
                {preview && (
                  <img src={preview} alt="Preview" className="w-full h-40 object-cover rounded-lg mt-2" />
                )}
                <textarea name="description" placeholder="Description" className="textarea textarea-bordered w-full" value={formData.description} onChange={handleChange}/>
                <div className="modal-action">
                <button type="button" className="btn" onClick={() => setIsEditModalOpen(false)}>Cancel</button>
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

export default ExpoManagement;