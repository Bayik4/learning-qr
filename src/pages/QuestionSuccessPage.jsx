import { Link } from "react-router";

export default function QuestionSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-sm">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <svg
              className="h-10 w-10 text-green-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        <h1 className="mb-3 text-3xl font-bold text-slate-900">
          Jawaban Berhasil Dikirim
        </h1>

        <p className="mb-8 text-slate-500">
          Terima kasih telah mengirimkan jawaban.
          Jawaban Anda telah tersimpan dan akan
          diproses oleh sistem.
        </p>

        <div className="space-y-3">
          <Link
            to="/"
            className="block w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Kembali ke Beranda
          </Link>

          <button
            onClick={() => window.close()}
            className="w-full rounded-lg border border-slate-300 py-3 font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Tutup Halaman
          </button>
        </div>
      </div>
    </div>
  );
}