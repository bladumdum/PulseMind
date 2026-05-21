export default function Navbar({ pageTitle = "Dashboard" }) {
  // Simulasi data pengguna (bisa diganti context/props nanti)
  const user = {
    name: "Fang",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80", // Foto placeholder premium
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4 flex items-center justify-between">
      {/* Kiri: Judul Halaman yang Dinamis */}
      <div>
        <h1 className="text-xl font-bold text-[#0B1468] tracking-tight transition-all">
          {pageTitle}
        </h1>
      </div>

      {/* Kanan: Fitur Notifikasi & Profil Pengguna */}
      <div className="flex items-center gap-4">
        {/* Tombol Notifikasi Kontur Halus */}
        <button className="relative p-2 text-slate-500 hover:text-[#0B1468] hover:bg-slate-50 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-slate-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
            />
          </svg>
          {/* Badge Bulat Notifikasi Aktif */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
        </button>

        {/* Garis Pembatas Vertikal */}
        <div className="h-6 w-[1px] bg-slate-200 hidden sm:block"></div>

        {/* Profil Pengguna Pintas */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-slate-700 group-hover:text-[#0B1468] transition-colors">
              {user.name}
            </p>
            <p className="text-[11px] font-medium text-emerald-600">
              Premium Member
            </p>
          </div>

          {/* Bingkai Foto Profil Berwarna Brand */}
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-9 h-9 rounded-xl object-cover ring-2 ring-slate-100 group-hover:ring-[#0B1468] transition-all"
            />
            {/* Indikator Status Online Hijau */}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white"></span>
          </div>
        </div>
      </div>
    </nav>
  );
}
