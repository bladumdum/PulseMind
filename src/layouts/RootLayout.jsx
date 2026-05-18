import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function RootLayout() {
  return (
    <div className="grid grid-cols-12 min-h-screen gap-4">
      <aside className="col-span-3">
        <Sidebar />
      </aside>
      <main className="col-span-9">
        <Outlet />
      </main>
    </div>
  );
}

export default RootLayout;
