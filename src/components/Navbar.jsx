import { Link, useNavigate } from "react-router";
import { authApi } from "../service/auth.api";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await authApi.signOut();
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Gagal logout");
    }
  };

  return (
    <nav className="border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          to="/questions/list"
          className="text-xl font-bold text-blue-600"
        >
          QR Learning
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/questions/list"
            className="rounded-lg px-4 py-2 text-slate-600 hover:bg-slate-100"
          >
            Questions
          </Link>

          <Link
            to="/questions/create"
            className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            Create Question
          </Link>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}