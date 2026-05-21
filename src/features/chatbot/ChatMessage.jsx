// Menambahkan default object {} agar tidak crash jika message bernilai undefined
export default function ChatMessage({ message = {} }) {
  // Gunakan fallback value jika property di dalam message kosong
  const sender = message.sender || "ai";
  const text = message.text || "";
  const time = message.time || "";

  const isUser = sender === "user";

  // Jika teks kosong, tidak perlu merender apa pun
  if (!text) return null;

  return (
    <div className={`flex w-full ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex flex-col max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
            isUser
              ? "bg-[#0B1468] text-white rounded-tr-none"
              : "bg-white border border-slate-100 text-slate-700 rounded-tl-none"
          }`}>
          <p className="whitespace-pre-line">{text}</p>
        </div>
        <span className="text-[10px] text-slate-400 mt-1 font-medium px-1">
          {time}
        </span>
      </div>
    </div>
  );
}
