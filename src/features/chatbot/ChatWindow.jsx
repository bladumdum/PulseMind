export default function ChatMessage({ message, isUser }) {
  return (
    <div
      className={`flex w-full gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {/* Avatar Gemini AI (Hanya muncul jika pesan dari AI) */}
      {!isUser && (
        <div className="w-8 h-8 rounded-xl from-emerald-500 to-teal-400 flex items-center justify-center shadow-sm text-white text-sm shrink-0">
          ✨
        </div>
      )}

      {/* Gelembung Chat (Chat Bubble) */}
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm transition-all ${
          isUser
            ? "bg-[#0B1468] text-white rounded-tr-none" // Gaya Chat User (Navy Blue)
            : "bg-white text-slate-700 border border-slate-100 rounded-tl-none" // Gaya Chat Gemini AI
        }`}>
        {/* Teks Pesan */}
        <p className="whitespace-pre-line">{message.text}</p>

        {/* Indikator Waktu/Timestamp */}
        <span
          className={`text-[10px] block mt-1.5 text-right font-medium ${
            isUser ? "text-blue-200" : "text-slate-400"
          }`}>
          {message.time}
        </span>
      </div>

      {/* Avatar User (Hanya muncul jika pesan dari User) */}
      {isUser && (
        <div className="w-8 h-8 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-sm shrink-0 font-bold text-[#0B1468]">
          F
        </div>
      )}
    </div>
  );
}
