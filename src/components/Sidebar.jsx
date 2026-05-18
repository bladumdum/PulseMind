import { Link } from "react-router-dom";

function Sidebar() {
  const pages = ["DashboardPage", "Chat", "Settings"];
  return (
    <nav className=" bg-neutral-inverse-primary h-screen text-neutral-primary flex flex-col items-center gap-8 py-12">
      <h1>
        Pulse<span className=" text-brand-tertiary">Mind</span>
      </h1>
      <ul className="flex flex-col items-center gap-2 list-none">
        {pages.map((page) => (
          <li key={page}>
            <Link
              to={
                page.toLowerCase() === "dashboardpage"
                  ? "/"
                  : page.toLowerCase()
              }>
              {page}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
