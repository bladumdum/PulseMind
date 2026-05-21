import React, { useState, useRef, useEffect } from "react";
import Card from "../../components/Card";
import Button from "../../components/Button";

export default function ChatWindow() {
  // 1. State untuk menampung riwayat pesan (Simulasi data awal)
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "ai",
      text: "Halo Fang! Selesai melihat dasbormu hari ini, konsumsi air minummu sudah bagus, tapi jangan lupa istirahat yang cukup ya karena tidurmu baru terpenuhi 90%. Ada yang bisa saya bantu terkait kesehatan fisik atau mentalmu hari ini? 🌿",
      time: "14:32",
    },
  ]);

  // 2. State untuk input teks aktif dan status loading mengetik
  const [inputMessage, setInputMessage] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Ref untuk otomatis melakukan scroll ke pesan paling bawah
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAiTyping]);

  // 3. Fungsi pengiriman pesan user
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Tambah pesan User ke state
    const userMessage = {
      id: Date.now(),
      sender: "user",
      text: inputMessage,
      time: currentTime,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");

    // Simulasi respons AI Gemini setelah delay singkat
    setIsAiTyping(true);
    setTimeout(() => {
      setIsAiTyping(false);
      const aiResponse = {
        id: Date.now() + 1,
        sender: "ai",
        text: `Terima kasih atas ceritamu. Saya memahami kondisimu. Berdasarkan data evaluasi PulseMind, mari kita coba lakukan latihan pernapasan dalam (*deep breathing*) selama 2 menit untuk meredakan keteganganmu. Bagaimana? ✨`,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1500);
  };

  return (
    <Card className="h-[calc(100vh-120px)] max-w-5xl mx-auto flex flex-col bg-white">
      {/* HEADER: Identitas Gemini AI */}
      <Card.Header className="bg-slate-50/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-200">
            <span className="text-white text-base">✨</span>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
              Gemini Health Assistant
            </h4>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <p className="text-xs text-slate-400 font-medium">
                Sistem Analisis Aktif
              </p>
            </div>
          </div>
        </div>
      </Card.Header>

      {/* BODY: Area Gelembung Obrolan (Scrollable) */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30 custom-scrollbar">
        {messages.map((msg) => {
          const isUser = msg.sender === "user";
          return (
            <div
              key={msg.id}
              className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
              <div
                className={`flex flex-col max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
                {/* Kotak Pesan */}
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    isUser
                      ? "bg-[#0B1468] text-white rounded-tr-none shadow-sm"
                      : "bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm shadow-slate-100"
                  }`}>
                  <p>{msg.text}</p>
                </div>
                {/* Waktu Kirim */}
                <span className="text-[10px] text-slate-400 mt-1 font-medium px-1">
                  {msg.time}
                </span>
              </div>
            </div>
          );
        })}

        {/* Indikator Animasi AI Mengetik */}
        {isAiTyping && (
          <div className="flex justify-start">
            <div className="flex flex-col items-start max-w-[75%]">
              <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-1 shadow-sm">
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        )}

        {/* Anchor element untuk auto-scroll */}
        <div ref={chatEndRef} />
      </div>

      {/* FOOTER: Form Input Pesan */}
      <div className="p-4 bg-white border-t border-slate-100">
        <form onSubmit={handleSendMessage} className="flex gap-3 items-center">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Tanyakan analisis stres, pola tidur, atau tips menu sehat..."
            className="flex-1 px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-[#0B1468] focus:ring-1 focus:ring-[#0B1468] transition-all"
          />
          <Button
            type="submit"
            variant="brand"
            className="px-5 py-3 shrink-0"
            disabled={!inputMessage.trim()}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-4 h-4 mr-1">
              <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
            </svg>
            Kirim
          </Button>
        </form>
      </div>
    </Card>
  );
}
