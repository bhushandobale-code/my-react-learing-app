import { Outlet } from "react-router-dom";
import "../styles/Layout.css";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

function Layout() {
  return (
    <main className="admin-content">
      <Header />
      <Sidebar />
      <div className="admin-page-content">
        <Outlet />
      </div>
    </main>
  );
}

export default Layout;