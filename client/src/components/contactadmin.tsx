import { useState, useEffect } from "react";
import { FaEdit, FaPlus, FaTrash } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import toast from "react-hot-toast";

interface Contact {
  _id: string;
  image: string;
  name: string;
  link: string;
}

export default function Contactsadmin() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [contactImage, setContactImage] = useState<File | null>(null);
  const [contactName, setContactName] = useState("");
  const [contactLink, setContactLink] = useState("");
  const [editId, setEditId] = useState<string | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);

  const API_URL = import.meta.env.VITE_API_URL;

  const fetchContacts = async () => {
    try {
      const res = await fetch(`${API_URL}/api/contacts`);
      const data = await res.json();
      setContacts(data);
    } catch {
      toast.error("Failed to load contacts");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleAddContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactImage || !contactName || !contactLink) {
      return toast.error("Please fill in all fields");
    }

    try {
      const formData = new FormData();
      formData.append("image", contactImage);
      formData.append("name", contactName);
      formData.append("link", contactLink);

      const res = await fetch(`${API_URL}/api/contacts`, {
        method: "POST",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });

      if (res.ok) {
        toast.success("Contact added successfully");
        setOpen(false);
        fetchContacts();
        resetForm();
      } else {
        toast.error("Error adding contact");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleEditContact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactLink) {
      return toast.error("Please fill in all fields");
    }

    try {
      const formData = new FormData();
      if (contactImage) formData.append("image", contactImage);
      formData.append("name", contactName);
      formData.append("link", contactLink);

      const res = await fetch(`${API_URL}/api/contacts/${editId}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        body: formData,
      });

      if (res.ok) {
        toast.success("Contact updated successfully");
        setEditOpen(false);
        fetchContacts();
        resetForm();
      } else {
        toast.error("Error updating contact");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  const handleDelete = (id: string) => {
    toast.custom(
      (t) => (
        <div
          className={`bg-gray-800 p-6 text-white rounded-lg shadow-lg flex flex-col gap-4 w-[300px] text-center ${
            t.visible ? "animate-enter" : "animate-leave"
          }`}
        >
          <span className="font-semibold text-lg">
            Are you sure you want to delete?
          </span>
          <div className="flex justify-center gap-3">
            <button
              className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              onClick={() => {
                deleteContact(id);
                toast.dismiss(t.id);
              }}
            >
              Yes
            </button>
            <button
              className="bg-gray-600 px-4 py-1 rounded hover:bg-gray-500"
              onClick={() => toast.dismiss(t.id)}
            >
              No
            </button>
          </div>
        </div>
      ),
      { duration: Infinity, position: "top-center" }
    );
  };

  const deleteContact = async (id: string) => {
    try {
      const res = await fetch(`${API_URL}/api/contacts/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (res.ok) {
        toast.success("Contact deleted successfully");
        fetchContacts();
      } else {
        toast.error("Error deleting contact");
      }
    } catch {
      toast.error("Something went wrong");
    }
  };

  const resetForm = () => {
    setContactImage(null);
    setContactName("");
    setContactLink("");
    setEditId(null);
    setExistingImage(null);
  };

  return (
    <div className="w-full bg-gray-600 text-white h-screen overflow-y-scroll scroll-hidden pt-12 flex flex-col">
      <h1 className="text-5xl text-center font-extrabold">CONTACTS</h1>

      <div className="w-full flex justify-center md:justify-end mt-3 px-4">
        <button
          onClick={() => {
            resetForm();
            setOpen(true);
          }}
          className="px-10 py-3 bg-white text-black rounded-full text-xl font-semibold flex items-center gap-3"
        >
          <FaPlus /> Add contact
        </button>
      </div>

      <div className="flex-1 px-4">
        {contacts.map((contact) => (
          <div
            key={contact._id}
            className="p-6 mt-4 flex flex-col md:flex-row items-center justify-between rounded-lg border border-gray-400 bg-gray-700"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 border border-gray-400 rounded-md w-full">
              <div className="flex justify-center md:w-1/4">
                <img
                  src={contact.image}
                  className="w-12 h-12 rounded-full object-cover"
                  alt={contact.name}
                />
              </div>
              <div className="text-center md:w-1/4">
                <h1 className="text-lg font-semibold">{contact.name}</h1>
              </div>
              <div className="text-center md:w-1/4 break-all">
                <a
                  href={contact.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-400 underline line-clamp-1"
                >
                  {contact.link}
                </a>
              </div>
            </div>
            <div className="flex">
              <button
                onClick={() => {
                  setEditOpen(true);
                  setEditId(contact._id);
                  setContactName(contact.name);
                  setContactLink(contact.link);
                  setExistingImage(contact.image);
                  setContactImage(null);
                }}
                className="p-4 bg-yellow-500 rounded-md w-full md:w-16 flex justify-center"
              >
                <FaEdit />
              </button>
              <button
                onClick={() => handleDelete(contact._id)}
                className="p-4 bg-red-500 rounded-md w-full md:w-16 flex justify-center"
              >
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>

      {open && (
        <Modal
          title="ADD CONTACT"
          setOpen={setOpen}
          onSubmit={handleAddContact}
          contactImage={contactImage}
          setContactImage={setContactImage}
          contactName={contactName}
          setContactName={setContactName}
          contactLink={contactLink}
          setContactLink={setContactLink}
          existingImage={null}
        />
      )}

      {editOpen && (
        <Modal
          title="EDIT CONTACT"
          setOpen={setEditOpen}
          onSubmit={handleEditContact}
          contactImage={contactImage}
          setContactImage={setContactImage}
          contactName={contactName}
          setContactName={setContactName}
          contactLink={contactLink}
          setContactLink={setContactLink}
          existingImage={existingImage}
        />
      )}
    </div>
  );
}

interface ModalProps {
  title: string;
  setOpen: (v: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
  contactImage: File | null;
  setContactImage: (file: File | null) => void;
  contactName: string;
  setContactName: (v: string) => void;
  contactLink: string;
  setContactLink: (v: string) => void;
  existingImage: string | null;
}

function Modal({
  title,
  setOpen,
  onSubmit,
  contactImage,
  setContactImage,
  contactName,
  setContactName,
  contactLink,
  setContactLink,
  existingImage,
}: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center px-4">
      <div className="relative bg-gray-900 text-white w-full max-w-md rounded-2xl shadow-xl p-6 space-y-6">
        <button
          onClick={() => setOpen(false)}
          className="absolute top-4 right-4 text-zinc-400 text-2xl"
        >
          <IoClose />
        </button>

        <div className="text-center space-y-1">
          <h2 className="text-2xl font-bold uppercase">{title}</h2>
        </div>

        <form onSubmit={onSubmit} className="space-y-8 pt-8">
          <div className="relative w-full max-w-md">
            <label className="absolute -top-3 left-3 bg-gray-900 px-1 text-sm text-blue-400">
              Contact image
            </label>
            {existingImage && !contactImage && (
              <img
                src={existingImage}
                alt="Existing"
                className="w-16 h-16 object-cover rounded-full mb-2"
              />
            )}
            <input
              type="file"
              onChange={(e) =>
                setContactImage(e.target.files ? e.target.files[0] : null)
              }
              className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative w-full max-w-md">
            <label className="absolute -top-3 left-3 bg-gray-900 px-1 text-sm text-blue-400">
              Contact name
            </label>
            <input
              type="text"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              autoComplete="off"
              className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative w-full max-w-md">
            <label className="absolute -top-3 left-3 bg-gray-900 px-1 text-sm text-blue-400">
              Contact link
            </label>
            <input
              type="text"
              value={contactLink}
              onChange={(e) => setContactLink(e.target.value)}
              autoComplete="off"
              className="w-full border border-blue-400 rounded-md px-3 py-3 bg-gray-900 text-white outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button className="w-full bg-blue-600 hover:bg-blue-600/90 text-white font-semibold py-2 rounded-md transition">
            SAVE
          </button>
        </form>
      </div>
    </div>
  );
}
