import { useFinance } from "../hooks/useFinance";
import { Button } from "./Button";
import { RoleSwitcher } from "./RoleSwitcher";
import { Menu, X, Wallet } from "lucide-react";

export function Header({ mobileMenuOpen, setMobileMenuOpen }) {
  const { role } = useFinance();

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              ) : (
                <Menu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              )}
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Wallet className="w-5 h-5 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                  Finance Pro
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Manage your wealth
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <RoleSwitcher />
            <span className="hidden sm:inline text-sm text-gray-500 dark:text-gray-400 capitalize">
              {role}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => document.documentElement.classList.toggle("dark")}
            >
              <span className="sr-only">Toggle theme</span>
              🌓
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
