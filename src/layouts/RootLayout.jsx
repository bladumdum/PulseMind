import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function RootLayout() {
  return (
    // Menggunakan flex agar pembagian kiri-kanan lebih fleksibel dan solid
    <div className="flex min-h-screen bg-[#0F172A] overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 h-screen sticky top-0 shrink-0 border-r border-slate-800 hidden md:block">
        <Sidebar />
      </aside>

      {/* Main Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Navbar />

        <main className="flex-1 overflow-y-auto p-6 bg-[#111827]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default RootLayout;
