import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { questionApi } from "../service/question.api";
import { answerApi } from "../service/answer.api";

export default function QuestionPage() {
  const { id } = useParams();
  const navigate = useNavigate()

  const [question, setQuestion] = useState(null);

  const [participant, setParticipant] = useState({
    started: false,
    name: "",
  });

  const [tempName, setTempName] = useState("");
  const [answer, setAnswer] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchQuestion = async () => {
    try {
      const data = await questionApi.getQuestionById(id);
      setQuestion(data);
    } catch (error) {
      console.error(error);
      alert("Gagal memuat pertanyaan");
    } finally {
      setLoading(false);
    }
  };

  const handleStart = () => {
    if (!tempName.trim()) {
      alert("Nama wajib diisi");
      return;
    }

    setParticipant({
      started: true,
      name: tempName.trim(),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!answer.trim()) {
      alert("Jawaban tidak boleh kosong");
      return;
    }

    const isCorrect =
      answer.trim().toLowerCase() ===
      question.answer.trim().toLowerCase();

    const score = isCorrect
      ? question.point
      : 0;

    try {
      setSubmitting(true);

      // TODO:
      const result = await answerApi.createAnswer({
        name: participant.name,
        questionId: question.id,
        answer,
        point: score,
        isCorrect
      });

      navigate("/questions/success", {
        state: {
          isCorrect: result.is_correct,
          score: result.point,
          maxScore: question.point,
          question: question.question,
        },
      });

      setAnswer("");
    } catch (error) {
      console.error(error);
      alert("Gagal mengirim jawaban");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (id) {
      (async () => {
        await fetchQuestion();
      })()
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Memuat pertanyaan...
      </div>
    );
  }

  if (!question) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Pertanyaan tidak ditemukan
      </div>
    );
  }

  if (!participant.started) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="mb-2 text-2xl font-bold text-slate-900">
            Selamat Datang
          </h1>

          <p className="mb-6 text-slate-500">
            Masukkan nama Anda untuk mulai mengerjakan soal.
          </p>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="participant-name"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Nama Peserta
              </label>

              <input
                id="participant-name"
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              onClick={handleStart}
              className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Mulai
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl bg-white p-8 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
              Question #{question.id}
            </span>

            <span className="text-sm text-slate-500">
              Peserta:{" "}
              <span className="font-semibold text-slate-700">
                {participant.name}
              </span>
            </span>
          </div>

          <h1 className="mb-6 text-3xl font-bold text-slate-900">
            {question.question}
          </h1>

          <div className="mb-8 rounded-xl border border-green-200 bg-green-50 p-4">
            <p className="text-sm text-slate-500">
              Skor Pertanyaan
            </p>

            <p className="text-3xl font-bold text-green-600">
              {question.point}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="answer"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Jawaban Anda
              </label>

              <textarea
                id="answer"
                rows={5}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Tuliskan jawaban Anda di sini..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
            >
              {submitting
                ? "Mengirim..."
                : "Kirim Jawaban"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}