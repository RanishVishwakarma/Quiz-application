import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Navbar() {
  const location = useLocation();

  const userId = useSelector(
    (state) => state.result?.userId
  );

  const isActive = (path) =>
    location.pathname === path
      ? "text-white border-b-2 border-secondary"
      : "text-gray-300 hover:text-white";

  return (
    <nav className="w-full bg-white/10 backdrop-blur-xl border-b border-white/20 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        <Link to="/" className="text-xl font-bold text-white">
          QuizApp
        </Link>

        <div className="flex gap-6 text-sm font-medium">
          <Link to="/" className={isActive("/")}>
            Home
          </Link>

          <Link to="/quiz" className={isActive("/quiz")}>
            Quiz
          </Link>

          <Link to="/result" className={isActive("/result")}>
            Result
          </Link>

          <Link
            to="/create"
            className="px-3 py-1 rounded-lg bg-secondary text-white"
          >
            Admin
          </Link>
        </div>

        <div className="text-sm text-gray-200">
          {userId ? `👤 ${userId}` : "Guest"}
        </div>
      </div>
    </nav>
  );
}
