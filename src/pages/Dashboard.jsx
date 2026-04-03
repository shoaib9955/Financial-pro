import { memo } from "react";
import { useFinance } from "../hooks/useFinance";
import { StatCard } from "../components/StatCard";
import { BalanceChart } from "../components/BalanceChart";
import { SpendingChart } from "../components/SpendingChart";
import { TransactionList } from "../components/TransactionList";
import { Insights } from "../components/Insights";
import { Wallet, ArrowUpCircle, ArrowDownCircle } from "lucide-react";

export const Dashboard = memo(function Dashboard() {
  const { totalBalance, totalIncome, totalExpenses } = useFinance();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Balance"
          value={totalBalance}
          icon={<Wallet className="w-6 h-6 text-blue-600" />}
        />
        <StatCard
          title="Total Income"
          value={totalIncome}
          icon={<ArrowUpCircle className="w-6 h-6 text-green-600" />}
          trend="12% from last month"
          trendUp={true}
        />
        <StatCard
          title="Total Expenses"
          value={totalExpenses}
          icon={<ArrowDownCircle className="w-6 h-6 text-red-600" />}
          trend="8% from last month"
          trendUp={false}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceChart />
        <SpendingChart />
      </div>

      <Insights />

      <div>
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
          Recent Transactions
        </h2>
        <TransactionList />
      </div>
    </div>
  );
});
