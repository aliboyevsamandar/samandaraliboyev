import { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import toast from "react-hot-toast";

interface Skill {
  _id: string;
  name: string;
  image: string;
}

export default function Skillsadmin() {
  const [open, setOpen] = useState<boolean>(false);
  const [editOpen, setEditOpen] = useState<boolean>(false);
  const [skillName, setSkillName] = useState<string>("");
  const [skillImage, setSkillImage] = useState<File | null>(null);
  const [editName, setEditName] = useState<string>("");
  const [editImage, setEditImage] = useState<File | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [skills, setSkills] = useState<Skill[]>([]);

  const API_URL = import.meta.env.VITE_API_URL as string;
  const token = localStorage.getItem("token");

  const fetchSkills = async () => {
    try {
      const res = await fetch(`${API_URL}/api/skills`);
      if (!res.ok) throw new Error("Failed to fetch skills");
      const data: Skill[] = await res.json();
      setSkills(data);
    } catch {
      toast.error("Failed to load skills");
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleSkillImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSkillImage(e.target.files[0]);
    }
  };

  const handleEditImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setEditImage(e.target.files[0]);
    }
  };

  const handleAddSkill = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!skillName || !skillImage) {
      toast.error("Name and image are required");
      return;
    }

    const formData = new FormData();
    formData.append("name", skillName);
    formData.append("image", skillImage);

    try {
      const res = await fetch(`${API_URL}/api/skills`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token ?? ""}`,
        },
        body: formData,
      });

      if (!res.ok) throw new Error();

      await res.json();
      fetchSkills();
      setOpen(false);
      setSkillName("");
      setSkillImage(null);
      toast.success("Skill added successfully");
    } catch {
      toast.error("Failed to add skill");
    }
  };

  const handleEditSkill = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editId) return;

    if (!editName) {
      toast.error("Name is required");
      return;
    }

    const formData = new FormData();
    formData.append("name", editName);
    if (editImage) formData.append("image", editImage);

    try {
      const res = await fetch(`${API_URL}/api/skills/${editId}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token ?? ""}`,
        },
        body: formData,
      });

      if (!res.ok) throw new Error();

      await res.json();
      fetchSkills();
      setEditOpen(false);
      setEditId(null);
      setEditName("");
      setEditImage(null);
      toast.success("Skill updated successfully");
    } catch {
      toast.error("Failed to update skill");
    }
  };

  const handleDelete = (id: string) => {
    toast(
      (t) => (
        <div className="flex flex-col gap-3 text-black">
          <span className="text-lg font-semibold">
            Are you sure you want to delete it?
          </span>
          <div className="flex gap-3 justify-end">
            <button
              onClick={() => {
                deleteSkill(id);
                toast.dismiss(t.id);
              }}
              className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Yes
            </button>
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-4 py-1 bg-gray-300 rounded hover:bg-gray-400"
            >
              No
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity,
        position: "top-center",
        style: { background: "#fff", color: "#000" },
      }
    );
  };

  const deleteSkill = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/api/skills/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token ?? ""}`,
        },
      });

      if (!res.ok) throw new Error();

      setSkills((prev) => prev.filter((skill) => skill._id !== id));
      toast.success("Skill deleted successfully");
    } catch {
      toast.error("Failed to delete skill");
    }
  };

  return (
    <div className="w-full bg-gray-600 h-screen overflow-y-scroll scroll-hidden text-white pt-12 px-4">
      <h1 className="text-5xl text-white text-center font-extrabold">SKILLS</h1>

      <div className="w-full flex justify-center md:justify-end mt-3">
        <button
          onClick={() => setOpen(true)}
          className="px-10 py-3 bg-white text-black rounded-full text-xl font-semibold flex items-center gap-3"
        >
          <FaPlus /> Add skill
        </button>
      </div>

      {skills.map((skill) => (
        <div
          key={skill._id}
          className="p-6 mt-4 md:flex rounded-lg border bg-gray-700 border-gray-400"
        >
          <div className="p-2 w-full flex justify-between rounded border border-gray-400">
            <div className="w-1/2 flex justify-center">
              <img
                src={`${API_URL}/uploads/${skill.image}`}
                className="w-20 h-20 object-cover"
                alt={skill.name}
              />
            </div>
            <div className="w-1/2 flex items-center justify-center">
              <h1 className="text-lg font-semibold">{skill.name}</h1>
            </div>
          </div>

          <div className="flex">
            <button
              onClick={() => {
                setEditOpen(true);
                setEditName(skill.name);
                setEditId(skill._id);
                setEditImage(null);
              }}
              className="p-4 bg-yellow-500 rounded-md w-full md:w-16 flex justify-center items-center"
            >
              <FaEdit />
            </button>
            <button
              onClick={() => handleDelete(skill._id)}
              className="p-4 bg-red-500 rounded-md w-full md:w-16 flex justify-center items-center"
            >
              <FaTrash />
            </button>
          </div>
        </div>
      ))}

      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
          <div className="relative bg-gray-900 w-full max-w-md rounded-2xl shadow-xl p-6 space-y-6">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 text-2xl hover:text-white"
            >
              <IoClose />
            </button>
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-bold uppercase">ADD SKILL</h2>
            </div>
            <form onSubmit={handleAddSkill} className="space-y-8 pt-8">
              <div className="relative w-full max-w-md">
                <label className="absolute -top-3 left-3 bg-gray-900 px-1 text-sm text-blue-400">
                  Skill Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleSkillImageChange}
                  className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white"
                  required
                />
              </div>
              <div className="relative w-full max-w-md">
                <label className="absolute -top-3 left-3 bg-gray-900 px-1 text-sm text-blue-400">
                  Skill Name
                </label>
                <input
                  type="text"
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
              >
                SAVE
              </button>
            </form>
          </div>
        </div>
      )}

      {editOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
          <div className="relative bg-gray-900 w-full max-w-md rounded-2xl shadow-xl p-6 space-y-6">
            <button
              onClick={() => setEditOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 text-2xl hover:text-white"
            >
              <IoClose />
            </button>
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-bold uppercase">EDIT SKILL</h2>
            </div>
            <form onSubmit={handleEditSkill} className="space-y-8 pt-8">
              <div className="relative w-full max-w-md">
                <label className="absolute -top-3 left-3 bg-gray-900 px-1 text-sm text-blue-400">
                  Skill Image (optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleEditImageChange}
                  className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white"
                />
              </div>
              <div className="relative w-full max-w-md">
                <label className="absolute -top-3 left-3 bg-gray-900 px-1 text-sm text-blue-400">
                  Skill Name
                </label>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  type="text"
                  className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
              >
                SAVE
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
