import { Link, useLocation } from "react-router";

export default function QuestionSuccessPage() {
  const { state } = useLocation();

  const isCorrect = state?.isCorrect;
  const score = state?.score ?? 0;
  const maxScore = state?.maxScore ?? 0;
  const question = state?.question;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-8 text-center shadow-sm">
        <div className="mb-6 flex justify-center">
          <div
            className={`flex h-24 w-24 items-center justify-center rounded-full ${
              isCorrect
                ? "bg-green-100"
                : "bg-red-100"
            }`}
          >
            {isCorrect ? (
              <svg
                className="h-12 w-12 text-green-600"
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
            ) : (
              <svg
                className="h-12 w-12 text-red-600"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 6l12 12M18 6L6 18"
                />
              </svg>
            )}
          </div>
        </div>

        <h1
          className={`mb-3 text-3xl font-bold ${
            isCorrect
              ? "text-green-600"
              : "text-red-600"
          }`}
        >
          {isCorrect
            ? "Jawaban Benar 🎉"
            : "Jawaban Kurang Tepat 😔"}
        </h1>

        <p className="mb-6 text-slate-500">
          {isCorrect
            ? "Selamat! Anda berhasil menjawab pertanyaan dengan benar."
            : "Terima kasih telah berpartisipasi. Tetap semangat belajar dan mencoba lagi."}
        </p>

        {question && (
          <div className="mb-6 rounded-xl bg-slate-50 p-4 text-left">
            <p className="mb-2 text-sm text-slate-500">
              Pertanyaan
            </p>

            <p className="font-medium">
              {question}
            </p>
          </div>
        )}

        <div
          className={`mb-8 rounded-xl p-5 ${
            isCorrect
              ? "border border-green-200 bg-green-50"
              : "border border-red-200 bg-red-50"
          }`}
        >
          <p className="text-sm text-slate-500">
            Skor Yang Didapat
          </p>

          <h2
            className={`mt-2 text-5xl font-bold ${
              isCorrect
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {score}
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            dari {maxScore} poin
          </p>
        </div>

        {isCorrect && (
          <div className="mb-8 rounded-xl bg-yellow-50 p-4">
            🏆 Mantap! Anda mendapatkan poin
            penuh untuk pertanyaan ini.
          </div>
        )}

        {!isCorrect && (
          <div className="mb-8 rounded-xl bg-blue-50 p-4">
            📚 Jangan menyerah. Setiap jawaban
            adalah kesempatan untuk belajar.
          </div>
        )}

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