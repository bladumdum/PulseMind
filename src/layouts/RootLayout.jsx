import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function RootLayout() {
  return (
    // Menggunakan flex agar pembagian kiri-kanan lebih fleksibel dan solid
    <div className="flex min-h-screen bg-neutral-primary overflow-hidden">
      {/* KIRI: Sidebar (Dikunci tingginya agar menetap saat konten kanan di-scroll) */}
      <aside className="w-64 h-screen sticky top-0 shrink-0 border-r border-slate-100 hidden md:block">
        <Sidebar />
      </aside>

      {/* KANAN: Area Utama (Membentuk scrollbar mandiri jika konten melebihi tinggi layar) */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Navbar menetap di atas area konten */}
        <Navbar />

        {/* Konten Halaman yang Dinamis */}
        <main className="flex-1 overflow-y-auto p-6 bg-slate-50/50">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default RootLayout;
