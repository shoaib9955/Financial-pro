import { useState } from "react";
import { FinanceProvider } from "./context/FinanceContext";
import { useFinance } from "./hooks/useFinance";
import { Dashboard } from "./pages/Dashboard";
import { Transactions } from "./pages/Transactions";
import { InsightsPage } from "./pages/InsightsPage";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Toast } from "./components/Toast";

function AppContent() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { notification, clearNotification } = useFinance();

  const pages = {
    dashboard: <Dashboard />,
    transactions: <Transactions />,
    insights: <InsightsPage />,
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="lg:pl-56">
        <Header
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 lg:pl-56 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <Sidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            mobileMenuOpen={mobileMenuOpen}
            setMobileMenuOpen={setMobileMenuOpen}
          />
          <main className="flex-1 min-w-0">
            {pages[activeTab] || <Dashboard />}
          </main>
        </div>
      </div>
      {notification && (
        <Toast
          message={notification.message}
          type={notification.type}
          onClose={clearNotification}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}

export default App;
