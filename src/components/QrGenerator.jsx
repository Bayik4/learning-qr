import { useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function QRGenerator() {
  const [text, setText] = useState("");
  const qrRef = useRef(null);

  const downloadQRCode = () => {
    const canvas = qrRef.current?.querySelector("canvas");

    if (!canvas) return;

    const url = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.href = url;
    link.download = "qrcode.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "0 auto",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h2>QR Code Generator</h2>

      <input
        type="text"
        placeholder="Masukkan teks atau URL"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
        }}
      />

      {text && (
        <>
          <div ref={qrRef}>
            <QRCodeCanvas value={text} size={250} />
          </div>

          <button
            onClick={downloadQRCode}
            style={{
              marginTop: "20px",
              padding: "10px 16px",
              cursor: "pointer",
            }}
          >
            Download QR Code
          </button>
        </>
      )}
    </div>
  );
}