import { useState } from "react";
import {
  Link,
  Navigate,
  useNavigate,
} from "react-router";
import { authApi } from "../service/auth.api";
import { useAuth } from "../hooks/useAuth";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      form.password !== form.confirmPassword
    ) {
      setError("Password tidak sama");
      return;
    }

    if (form.password.length < 6) {
      setError(
        "Password minimal 6 karakter"
      );
      return;
    }

    try {
      setLoading(true);

      await authApi.signUp({
        email: form.email,
        password: form.password,
      });

      alert(
        "Registrasi berhasil, silakan login"
      );

      navigate("/login");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <Navigate
        to="/questions/list"
        replace
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100">
      <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl lg:grid-cols-2">
          {/* Left Side */}
          <div className="hidden bg-gradient-to-br from-indigo-600 to-blue-700 p-10 text-white lg:flex lg:flex-col lg:justify-center">
            <h1 className="text-4xl font-bold">
              QR Learning
            </h1>

            <p className="mt-4 text-lg text-indigo-100">
              Buat akun admin untuk mulai mengelola
              soal, QR Code, dan jawaban peserta.
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔐</span>
                <span>
                  Akun aman dengan Supabase Auth
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-2xl">📱</span>
                <span>
                  QR Code otomatis untuk setiap soal
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-2xl">📊</span>
                <span>
                  Kelola jawaban peserta dengan mudah
                </span>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="p-8 md:p-12">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold text-slate-900">
                Buat Akun Admin
              </h2>

              <p className="mt-2 text-slate-500">
                Daftar untuk mulai menggunakan QR
                Learning.
              </p>
            </div>

            {error && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email
                </label>

                <input
                  type="email"
                  placeholder="admin@example.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      email: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Minimal 6 karakter"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Konfirmasi Password
                </label>

                <input
                  type="password"
                  placeholder="Ulangi password"
                  value={form.confirmPassword}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      confirmPassword:
                        e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
              >
                {loading
                  ? "Mendaftarkan..."
                  : "Daftar"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-slate-500">
                Sudah punya akun?
              </p>

              <Link
                to="/login"
                className="mt-2 inline-block font-medium text-blue-600 hover:text-blue-700"
              >
                Login sekarang →
              </Link>
            </div>

            <div className="mt-8 border-t pt-6 text-center">
              <Link
                to="/"
                className="text-sm text-slate-500 hover:text-slate-700"
              >
                ← Kembali ke Landing Page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}