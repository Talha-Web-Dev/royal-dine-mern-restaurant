import { LogOut, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const AdminHeader = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  return (
    <header className="border-b border-white/10 bg-dark-light px-4 py-4">
      <div className="container-custom flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="text-primary" size={28} />

          <div>
            <h2 className="font-heading text-xl text-white">
              Royal Dine Admin
            </h2>
            <p className="text-xs text-muted">Welcome, {admin?.name}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border border-red-500/30 px-4 py-2 text-red-400 hover:bg-red-500/10"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;
