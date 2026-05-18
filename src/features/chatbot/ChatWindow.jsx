import ChatMessage from "./ChatMessage";

function ChatWindow() {
  return (
    <div className="">
      <main className="flex-1 overflow-y-auto p-6 space-y-6">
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
      </main>
    </div>
  );
}

export default ChatWindow;
