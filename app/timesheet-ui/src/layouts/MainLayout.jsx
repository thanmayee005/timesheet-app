import "../styles/layout.css";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <div className="main-layout">
      <Sidebar />

      <div className="content">
        <Navbar />

        <div className="page">
          {children}
        </div>
      </div>
    </div>
  );
}

export default MainLayout;