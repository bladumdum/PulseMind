import ChatMessage from "./ChatMessage";

function ChatWindow() {
  return (
    <>
      {/* USER CHAT */}
      <div className="flex justify-end">
        <div className="bg-black text-white px-4 py-3 rounded-2xl max-w-xl">
          Halo, bantu saya belajar React
        </div>
      </div>

      {/* AI CHAT */}
      <div className="flex justify-start">
        <ChatMessage />
      </div>
    </>
  );
}

export default ChatWindow;
