import { Link } from "react-router";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold text-blue-600">
            QR Learning
          </h1>

          <Link
            to="/questions/list"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Dashboard
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center">
        <div className="mb-4 rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-700">
          Interactive Learning with QR Code
        </div>

        <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-slate-900">
          Belajar Lebih Menarik Dengan QR Code Quiz
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-600">
          Buat pertanyaan, generate QR Code, dan biarkan peserta
          menjawab langsung dari smartphone mereka.
        </p>

        <div className="mt-10 flex gap-4">
          <Link
            to="/questions/create"
            className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
          >
            Buat Pertanyaan
          </Link>

          <Link
            to="/questions/list"
            className="rounded-xl border border-slate-300 px-6 py-3 font-medium hover:bg-slate-100"
          >
            Lihat Soal
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold">
            Cara Kerja
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 text-4xl">📝</div>

            <h3 className="mb-2 text-xl font-semibold">
              Buat Pertanyaan
            </h3>

            <p className="text-slate-500">
              Tambahkan pertanyaan, jawaban, dan skor yang akan
              diberikan kepada peserta.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 text-4xl">📱</div>

            <h3 className="mb-2 text-xl font-semibold">
              Generate QR Code
            </h3>

            <p className="text-slate-500">
              Sistem otomatis membuat QR Code untuk setiap
              pertanyaan yang dapat dicetak atau dibagikan.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 text-4xl">🏆</div>

            <h3 className="mb-2 text-xl font-semibold">
              Kumpulkan Jawaban
            </h3>

            <p className="text-slate-500">
              Peserta cukup scan QR dan mengirimkan jawaban
              melalui perangkat mereka.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-4xl font-bold text-white">
            Siap Membuat Quiz Interaktif?
          </h2>

          <p className="mt-4 text-blue-100">
            Mulai membuat pertanyaan pertama Anda sekarang.
          </p>

          <Link
            to="/questions/create"
            className="mt-8 inline-block rounded-xl bg-white px-6 py-3 font-medium text-blue-600 hover:bg-slate-100"
          >
            Mulai Sekarang
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-6">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-slate-500">
          © 2026 QR Learning. Built with React & Supabase.
        </div>
      </footer>
    </div>
  );
}