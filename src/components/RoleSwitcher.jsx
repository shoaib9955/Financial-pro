import { useFinance } from "../hooks/useFinance";
import { User, Shield } from "lucide-react";

export function RoleSwitcher() {
  const { role, setRole } = useFinance();

  return (
    <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-xl p-1 shadow-inner">
      <button
        onClick={() => setRole("viewer")}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          role === "viewer"
            ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm"
            : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
        }`}
      >
        <User className="w-4 h-4" />
        <span className="hidden sm:inline">Viewer</span>
      </button>
      <button
        onClick={() => setRole("admin")}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          role === "admin"
            ? "bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-sm"
            : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
        }`}
      >
        <Shield className="w-4 h-4" />
        <span className="hidden sm:inline">Admin</span>
      </button>
    </div>
  );
}
