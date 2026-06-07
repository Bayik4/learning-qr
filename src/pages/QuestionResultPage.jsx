import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { questionApi } from "../service/question.api";

export default function QuestionResultPage() {
  const { id } = useParams();

  const [answers, setAnswers] = useState([]);
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [questionData, answerData] =
        await Promise.all([
          questionApi.getQuestionById(id),
          questionApi.getQuestionResult(id),
        ]);

      setQuestion(questionData);
      setAnswers(answerData);
    } catch (error) {
      console.error(error);
      alert("Gagal memuat data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchData();
    })()
  }, [id]);

  const stats = useMemo(() => {
    const totalPeserta = answers.length;

    const jumlahBenar = answers.filter(
      (a) => a.is_correct
    ).length;

    const jumlahSalah = totalPeserta - jumlahBenar;

    const averageScore =
      totalPeserta === 0
        ? 0
        : (
            answers.reduce(
              (acc, curr) =>
                acc + (curr.score || 0),
              0
            ) / totalPeserta
          ).toFixed(2);

    return {
      totalPeserta,
      jumlahBenar,
      jumlahSalah,
      averageScore,
    };
  }, [answers]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <Link
              to="/questions/list"
              className="text-sm text-blue-600"
            >
              ← Kembali
            </Link>

            <h1 className="mt-2 text-3xl font-bold">
              Hasil Pertanyaan
            </h1>

            <p className="text-slate-500">
              {question?.question}
            </p>
          </div>
        </div>

        {/* Statistik */}
        <div className="mb-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-sm text-slate-500">
              Total Peserta
            </p>

            <h2 className="mt-2 text-3xl font-bold">
              {stats.totalPeserta}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-sm text-slate-500">
              Jumlah Benar
            </p>

            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {stats.jumlahBenar}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-sm text-slate-500">
              Jumlah Salah
            </p>

            <h2 className="mt-2 text-3xl font-bold text-red-600">
              {stats.jumlahSalah}
            </h2>
          </div>

          <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-sm text-slate-500">
              Average Score
            </p>

            <h2 className="mt-2 text-3xl font-bold text-blue-600">
              {stats.averageScore}
            </h2>
          </div>
        </div>

        {/* Detail Jawaban */}
        <div className="overflow-hidden rounded-xl bg-white shadow">
          <div className="border-b p-4">
            <h2 className="text-lg font-semibold">
              Detail Jawaban
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-4 text-left">
                    Nama
                  </th>

                  <th className="p-4 text-left">
                    Jawaban
                  </th>

                  <th className="p-4 text-center">
                    Status
                  </th>

                  <th className="p-4 text-center">
                    Score
                  </th>
                </tr>
              </thead>

              <tbody>
                {answers.map((answer) => (
                  <tr
                    key={answer.id}
                    className="border-t"
                  >
                    <td className="p-4">
                      {answer.name}
                    </td>

                    <td className="p-4">
                      {answer.answer}
                    </td>

                    <td className="p-4 text-center">
                      {answer.is_correct ? (
                        <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                          Benar
                        </span>
                      ) : (
                        <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                          Salah
                        </span>
                      )}
                    </td>

                    <td className="p-4 text-center font-semibold">
                      {answer.point}
                    </td>
                  </tr>
                ))}

                {answers.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="p-8 text-center text-slate-500"
                    >
                      Belum ada jawaban
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}