import { Link } from "react-router";
import {useAuth} from "../hooks/useAuth"

export default function LandingPage() {
  const {user} = useAuth()

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className="text-2xl font-bold text-blue-600"
          >
            QR Learning
          </Link>

          <div className="flex items-center gap-3">
            {!user && (
              <Link
                to="/login"
                className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Login
              </Link>
            )}

            <Link
              to="/questions/list"
              className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition hover:bg-blue-700"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-indigo-100" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:flex lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
              🚀 Interactive Learning Platform
            </span>

            <h1 className="mt-6 text-5xl font-extrabold leading-tight text-slate-900 lg:text-6xl">
              Belajar Interaktif
              <span className="block text-blue-600">
                Dengan QR Code
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-600">
              Buat pertanyaan, generate QR Code, dan biarkan
              peserta menjawab langsung dari smartphone mereka
              dengan mudah dan cepat.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/questions/create"
                className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Buat Pertanyaan
              </Link>

              <Link
                to="/questions/list"
                className="rounded-xl border border-slate-300 px-6 py-3 font-medium transition hover:bg-slate-100"
              >
                Lihat Dashboard
              </Link>
            </div>
          </div>

          <div className="mt-12 flex justify-center lg:mt-0">
            <div className="rounded-3xl bg-white p-10 shadow-2xl">
              <div className="flex h-72 w-72 items-center justify-center rounded-2xl bg-slate-100 text-8xl">
                📱
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h3 className="text-4xl font-bold text-blue-600">
              ∞
            </h3>

            <p className="mt-2 text-slate-500">
              Pertanyaan Tanpa Batas
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h3 className="text-4xl font-bold text-green-600">
              QR
            </h3>

            <p className="mt-2 text-slate-500">
              QR Code Otomatis
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <h3 className="text-4xl font-bold text-purple-600">
              ⚡
            </h3>

            <p className="mt-2 text-slate-500">
              Respon Realtime
            </p>
          </div>
        </div>
      </section>

      {/* Cara Kerja */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-slate-900">
              Cara Kerja
            </h2>

            <p className="mt-4 text-slate-500">
              Hanya 3 langkah sederhana untuk membuat quiz
              interaktif.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 p-8 transition hover:shadow-md">
              <div className="mb-4 text-5xl">1️⃣</div>

              <h3 className="mb-2 text-xl font-semibold">
                Buat Soal
              </h3>

              <p className="text-slate-500">
                Tambahkan pertanyaan, jawaban dan skor yang
                ingin diberikan.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8 transition hover:shadow-md">
              <div className="mb-4 text-5xl">2️⃣</div>

              <h3 className="mb-2 text-xl font-semibold">
                Generate QR
              </h3>

              <p className="text-slate-500">
                Sistem otomatis membuat QR Code unik untuk
                setiap pertanyaan.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-8 transition hover:shadow-md">
              <div className="mb-4 text-5xl">3️⃣</div>

              <h3 className="mb-2 text-xl font-semibold">
                Scan & Jawab
              </h3>

              <p className="text-slate-500">
                Peserta cukup scan QR Code dan mengirimkan
                jawaban dari smartphone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl font-bold text-slate-900">
              Cocok Untuk Sekolah, Pelatihan dan Workshop
            </h2>

            <p className="mt-6 text-lg text-slate-600">
              Tingkatkan interaksi peserta dengan quiz berbasis
              QR Code. Tidak perlu aplikasi tambahan, cukup scan
              dan jawab langsung.
            </p>

            <ul className="mt-8 space-y-4">
              <li>✅ Mudah digunakan</li>
              <li>✅ QR Code otomatis</li>
              <li>✅ Mobile friendly</li>
              <li>✅ Monitoring jawaban peserta</li>
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <div className="flex h-80 items-center justify-center rounded-2xl bg-slate-100 text-7xl">
              📚
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold text-white">
            Siap Membuat Quiz Interaktif?
          </h2>

          <p className="mt-4 text-lg text-blue-100">
            Kelola pertanyaan dan QR Code dalam satu dashboard
            sederhana.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/questions/create"
              className="rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 transition hover:bg-slate-100"
            >
              Mulai Sekarang
            </Link>

            <Link
              to="/login"
              className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-blue-600"
            >
              Login Admin
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-8">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h3 className="text-lg font-semibold text-slate-900">
            QR Learning
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Platform pembelajaran interaktif berbasis QR Code.
          </p>

          <p className="mt-4 text-sm text-slate-400">
            © 2026 QR Learning. Built with React & Supabase.
          </p>
        </div>
      </footer>
    </div>
  );
}