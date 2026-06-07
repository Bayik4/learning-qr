import { QRCodeCanvas } from "qrcode.react";
import { useEffect, useState } from "react";
import { questionApi } from "../service/question.api";
import AdminLayout from "../layouts/AdminLayout";
import { Link } from "react-router";

export default function ListQuestionPage() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchQuestions = async () => {
    try {
      const data = await questionApi.getQuestions();
      setQuestions(data);
    } catch (error) {
      console.error(error);
      alert("Gagal memuat data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      await fetchQuestions();
    })()
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }


  const downloadQRCode = (id) => {
    const canvas = document.querySelector(
      `#qr-${id} canvas`
    );

    if (!canvas) return;

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `question-${id}.png`;
    link.click();
  };

  return (
    <AdminLayout>

    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">
              List Questions
            </h1>
            <p className="text-slate-500">
              Kelola QR Code dan skor pertanyaan
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {questions.map((question) => (
            <div
              key={question.id}
              className="rounded-xl bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div
                id={`qr-${question.id}`}
                className="mb-4 flex justify-center"
              >
                <QRCodeCanvas
                  value={question.qr_value}
                  size={180}
                />
              </div>

              <h2 className="mb-2 text-lg font-semibold">
                {question.question}
              </h2>

              <div className="mb-4">
                <span className="text-sm text-slate-500">
                  Score
                </span>
                <p className="text-2xl font-bold text-green-600">
                  {question.point}
                </p>
              </div>

              <button
                onClick={() => downloadQRCode(question.id)}
                className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              >
                Download QR
              </button>

              <Link
                to={`/questions/${question.id}/result`}
                className="mt-2 block w-full rounded-lg bg-green-600 px-4 py-2 text-center text-white hover:bg-green-700"
              >
                Lihat Hasil
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>

    </AdminLayout>
  );
}