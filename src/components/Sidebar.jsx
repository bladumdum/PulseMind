import { Link, useLocation } from "react-router-dom";

export default function Sidebar({ currentPath = "/" }) {
  const location = useLocation();
  const menuItems = [
    {
      title: "Dashboard",
      path: "/",
      icon: (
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
            d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z"
          />
        </svg>
      ),
    },
    {
      title: "Chat Gemini",
      path: "/chat",
      isAi: true,
      icon: (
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
            d="M9.813 15.904L9 21l4.312-2.733a9.043 9.043 0 10-3.5-2.363z"
          />
        </svg>
      ),
    },
    {
      title: "Settings",
      path: "/settings",
      icon: (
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
            d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.767c-.31.236-.456.63-.382 1.01a17.115 17.115 0 0 1 0 .686c-.074.38.072.774.382 1.01l1.003.767a1.125 1.125 0 0 1 .26 1.43l-1.296 2.247a1.125 1.125 0 0 1-1.37.49l-1.216-.456c-.356-.133-.751-.072-1.076.124a6.57 6.57 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.004-.767c.31-.236.456-.63.382-1.01a17.115 17.115 0 0 1 0-.686c.074-.38-.072-.774-.382-1.01L3.61 11.99a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.49l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="h-screen w-64 bg-[#0B1468] text-white flex flex-col justify-between border-r border-blue-950">
      <div>
        {/* Logo */}
        <div className="px-6 py-6 flex items-center gap-3">
          <div className="w-8 h-8 from-emerald-400 to-cyan-400 rounded-xl flex items-center justify-center shadow-md shadow-emerald-500/20">
            <span className="text-white text-lg font-black">P</span>
          </div>

          <div>
            <h2 className="text-lg font-black tracking-wider">
              Pulse<span className="text-emerald-400">Mind</span>
            </h2>

            <p className="text-[10px] text-blue-200 font-medium tracking-widest uppercase">
              Health Platform
            </p>
          </div>
        </div>

        {/* Menu */}
        <nav className="mt-6 px-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.title}
                to={item.path}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                  isActive
                    ? "bg-white/10 text-white shadow-inner border-l-4 border-emerald-400 pl-3"
                    : "text-blue-100/70 hover:bg-white/5 hover:text-white"
                }`}>
                <div className="flex items-center gap-3">
                  <span
                    className={`transition-colors ${
                      isActive
                        ? "text-emerald-400"
                        : "text-blue-200/50 group-hover:text-blue-200"
                    }`}>
                    {item.icon}
                  </span>

                  <span>{item.title}</span>
                </div>

                {item.isAi && (
                  <span className="text-[10px] from-emerald-500 to-teal-400 text-white px-2 py-0.5 rounded-md font-bold shadow-sm shadow-emerald-500/30 animate-pulse">
                    AI
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 m-4 bg-white/5 rounded-2xl border border-white/10">
        <div className="flex items-center gap-3">
          <div className="text-xl">🌿</div>

          <div>
            <p className="text-xs font-bold text-white">Status Kesehatan</p>

            <p className="text-[11px] text-emerald-400 font-medium">
              Sangat Baik (85%)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
