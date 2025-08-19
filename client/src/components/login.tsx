import { useState } from "react";
import { IoClose } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

interface LoginProps {
  onClose: () => void;
}

export default function Login({ onClose }: LoginProps) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL as string;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error("Email or password is incorrect");
        return;
      }

      localStorage.setItem("token", data.token);
      toast.success("Successfully logged into admin panel");
      navigate("/admin");
      onClose();
    } catch {
      toast.error("Server error, please try again later");
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4 bg-black/40">
      <div className="relative w-full max-w-md p-6 space-y-6 bg-white shadow-xl dark:bg-gray-900 border-1 text-zinc-900 dark:text-white rounded-2xl">
        <button
          onClick={onClose}
          className="absolute text-2xl top-4 right-4 text-zinc-400"
        >
          <IoClose />
        </button>

        <div className="space-y-1 text-center">
          <h2 className="text-2xl font-bold uppercase">
            Login to your account
          </h2>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Welcome back! Please login to continue!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="pt-8 space-y-8">
          <div className="relative w-full max-w-md">
            <label className="absolute px-1 text-sm text-blue-400 bg-white -top-3 left-3 dark:bg-gray-900">
              Your email
            </label>
            <input
              value={email}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setEmail(e.target.value)
              }
              required
              autoComplete="off"
              type="text"
              className="w-full px-3 py-3 border border-blue-400 rounded-md outline-none dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative w-full max-w-md">
            <label className="absolute px-1 text-sm text-blue-400 bg-white -top-3 left-3 dark:bg-gray-900">
              Your password
            </label>
            <input
              value={password}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setPassword(e.target.value)
              }
              required
              autoComplete="off"
              type="password"
              className="w-full px-3 py-3 bg-white border border-blue-400 rounded-md outline-none dark:bg-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 font-semibold text-white transition bg-blue-600 rounded-md hover:bg-blue-600/90"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
