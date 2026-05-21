export default function ChatMessage({ message }) {
  // Destructuring data pesan dari props
  const { sender, text, time } = message;

  // Cek apakah pengirimnya adalah pengguna atau AI
  const isUser = sender === "user";

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex flex-col max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        {/* Kontainer Utama Gelembung Chat */}
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm transition-all duration-200 ${
            isUser
              ? "bg-[#0B1468] text-white rounded-tr-none shadow-blue-900/5"
              : "bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-slate-100/50"
          }`}>
          {/* Teks Pesan */}
          <p className="whitespace-pre-line">{text}</p>
        </div>

        {/* Waktu Kirim di Bawah Gelembung */}
        <span className="text-[10px] text-slate-400 mt-1 font-medium px-1 tracking-wide">
          {time}
        </span>
      </div>
    </div>
  );
}
