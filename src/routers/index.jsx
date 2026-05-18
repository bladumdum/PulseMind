import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import DashboardPage from "../pages/Index";
import ChatPage from "../pages/ChatPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "/chat", element: <ChatPage /> },
    ],
  },
]);
