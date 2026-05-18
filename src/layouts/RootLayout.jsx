import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function RootLayout() {
  return (
    <div className="grid grid-cols-12 min-h-screen bg-neutral-primary">
      <aside className="col-span-2">
        <Sidebar />
      </aside>
      <div className="col-span-10 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default RootLayout;
