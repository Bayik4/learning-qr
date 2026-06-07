import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { questionApi } from "../service/question.api";
import { useAuth } from "../hooks/useAuth";

export default function CreateQuestionPage() {
  const navigate = useNavigate();
  const {user} = useAuth()
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    question: "",
    answer: "",
    point: 0
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.question.trim()) {
      alert("Pertanyaan wajib diisi");
      return;
    }

    if (!form.answer.trim()) {
      alert("Jawaban wajib diisi");
      return;
    }

    if (form.point < 1) {
      alert("Skor minimal 1");
      return;
    }

    try {
      setLoading(true);

      await questionApi.createQuestion({...form, userId: user.id});

      alert("Pertanyaan berhasil dibuat");

      navigate("/questions/list");
    } catch (error) {
      console.error(error);
      alert("Gagal membuat pertanyaan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <div className="mb-6">
          <Link
            to="/questions/list"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            ← Kembali ke List Questions
          </Link>
        </div>

        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">
              Buat Pertanyaan
            </h1>

            <p className="mt-2 text-slate-500">
              Tambahkan pertanyaan baru beserta jawaban dan skor.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="question"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Pertanyaan
              </label>

              <textarea
                id="question"
                rows={4}
                value={form.question}
                onChange={(e) =>
                  setForm((state) => ({
                    ...state,
                    question: e.target.value,
                  }))
                }
                placeholder="Contoh: Apa ibu kota Indonesia?"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="answer"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Jawaban
              </label>

              <textarea
                id="answer"
                rows={4}
                value={form.answer}
                onChange={(e) =>
                  setForm((state) => ({
                    ...state,
                    answer: e.target.value,
                  }))
                }
                placeholder="Contoh: Jakarta"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="point"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Skor Jawaban
              </label>

              <input
                id="point"
                type="number"
                min={1}
                value={form.point}
                onChange={(e) =>
                  setForm((state) => ({
                    ...state,
                    point: Number(e.target.value),
                  }))
                }
                placeholder="Masukkan skor"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <Link
                to="/questions/list"
                className="rounded-lg border border-slate-300 px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Batal
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
              >
                {loading ? "Menyimpan..." : "Simpan Pertanyaan"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}