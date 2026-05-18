import { Link } from "react-router-dom";

function Sidebar() {
  const pages = [
    { name: "Dashboard", path: "/" },
    { name: "Chat", path: "/chat" },
    { name: "Settings", path: "/settings" },
  ];
  return (
    <nav className=" bg-neutral-inverse-primary h-screen text-neutral-primary flex flex-col items-center gap-8 py-12">
      <h1 className="text-4xl">
        Pulse<span className=" text-brand-primary">Mind</span>
      </h1>
      <ul className="flex flex-col items-center gap-2 list-none">
        {pages.map((page) => (
          <li key={page.name}>
            <Link to={page.path}>{page.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
