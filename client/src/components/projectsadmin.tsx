import { useEffect, useState } from "react";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { toast } from "react-hot-toast";

export default function Projectsadmin() {
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [image, setImage] = useState<File | null>(null);

  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editLink, setEditLink] = useState("");
  const [editImage, setEditImage] = useState<File | null>(null);

  const API_URL = import.meta.env.VITE_API_URL;

  const token = localStorage.getItem("token");

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/api/projects`);
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      toast.error("Error loading projects");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    toast.custom((t) => (
      <div className="bg-gray-900 text-white p-6 rounded-lg shadow-lg w-80 text-center">
        <h3 className="text-lg font-semibold mb-4">
          Are you sure you want to delete?
        </h3>
        <div className="flex justify-center gap-4">
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                const res = await fetch(`${API_URL}/api/projects/${id}`, {
                  method: "DELETE",
                  headers: {
                    Authorization: `Bearer ${token}`,
                  },
                });
                if (res.ok) {
                  toast.success("Project deleted");
                  fetchProjects();
                } else {
                  toast.error("Delete failed");
                }
              } catch {
                toast.error("Server error");
              }
            }}
            className="bg-red-500 text-white px-4 py-2 rounded-md"
          >
            Yes
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="bg-gray-700 text-white px-4 py-2 rounded-md"
          >
            No
          </button>
        </div>
      </div>
    ));
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !link || !image) {
      toast.error("Fill all fields");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("link", link);
      formData.append("image", image);

      const res = await fetch(`${API_URL}/api/projects`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (res.ok) {
        toast.success("Project added");
        setOpen(false);
        setTitle("");
        setLink("");
        setImage(null);
        fetchProjects();
      } else {
        toast.error("Add failed");
      }
    } catch {
      toast.error("Server error");
    }
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle || !editLink) {
      toast.error("Fill all fields");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", editTitle);
      formData.append("link", editLink);
      if (editImage) formData.append("image", editImage);

      const res = await fetch(`${API_URL}/projects/${selectedProject._id}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (res.ok) {
        toast.success("Project updated");
        setEditOpen(false);
        fetchProjects();
      } else {
        toast.error("Update failed");
      }
    } catch {
      toast.error("Server error");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="w-full bg-gray-600 overflow-y-scroll scroll-hidden h-screen text-white pt-12">
      <h1 className="text-5xl text-white text-center font-extrabold">
        PROJECTS
      </h1>
      <div className="w-full flex justify-center md:justify-end mt-3 px-4">
        <button
          onClick={() => setOpen(true)}
          className="px-10 py-3 bg-white text-black rounded-full text-xl font-semibold flex items-center gap-3"
        >
          <FaPlus /> Add project
        </button>
      </div>
      {loading ? (
        <div className="loader">
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
          <div className="circle"></div>
        </div>
      ) : (
        projects.map((p) => (
          <div
            key={p._id}
            className="p-6 mt-4 md:flex rounded-lg border border-gray-400 mx-4 bg-gray-700"
          >
            <div className="p-2 w-full md:flex justify-center md:justify-between rounded border border-gray-400">
              <div className="md:w-1/3 flex justify-center">
                <img
                  src={
                    p.image?.startsWith("http")
                      ? p.image
                      : `http://localhost:5000/uploads/${p.image}`
                  }
                  className="w-20 h-8 object-cover rounded"
                  alt={p.name}
                />
              </div>
              <div className="md:w-1/3 flex items-center justify-center">
                <h1 className="text-lg font-semibold text-center">{p.title}</h1>
              </div>
              <div className="md:w-1/3 flex items-center justify-center">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 underline"
                >
                  {p.link}
                </a>
              </div>
            </div>
            <div className="flex">
              <button
                onClick={() => {
                  setSelectedProject(p);
                  setEditTitle(p.title);
                  setEditLink(p.link);
                  setEditImage(null);
                  setEditOpen(true);
                }}
                className="p-4 bg-yellow-500 rounded-md flex justify-center"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => handleDelete(p._id)}
                className="p-4 bg-red-500 rounded-md flex justify-center"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))
      )}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
          <div className="relative bg-gray-900 text-white w-full max-w-md rounded-2xl shadow-xl p-6 space-y-6">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 text-2xl"
            >
              <IoClose />
            </button>

            <h2 className="text-2xl font-bold uppercase text-center">
              ADD PROJECT
            </h2>

            <form className="space-y-8 pt-4" onSubmit={handleAddProject}>
              <input
                type="text"
                placeholder="Project name"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white outline-none"
              />
              <input
                type="text"
                placeholder="Project link"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white outline-none"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImage(e.target.files?.[0] || null)}
                className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white outline-none"
              />
              <button className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md">
                SAVE
              </button>
            </form>
          </div>
        </div>
      )}
      {editOpen && selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
          <div className="relative bg-gray-900 text-white w-full max-w-md rounded-2xl shadow-xl p-6 space-y-6">
            <button
              onClick={() => setEditOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 text-2xl"
            >
              <IoClose />
            </button>

            <div className="text-center space-y-1">
              <h2 className="text-2xl font-bold uppercase">EDIT PROJECT</h2>
            </div>

            <form className="space-y-8 pt-8" onSubmit={handleEditSubmit}>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white outline-none"
              />
              <input
                type="text"
                value={editLink}
                onChange={(e) => setEditLink(e.target.value)}
                className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white outline-none"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setEditImage(e.target.files?.[0] || null)}
                className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white outline-none"
              />
              <button className="w-full bg-blue-600 text-white font-semibold py-2 rounded-md">
                UPDATE
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
