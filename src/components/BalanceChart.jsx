import { memo, useState, useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useFinance } from "../hooks/useFinance";
import { Card } from "./Card";

export const BalanceChart = memo(function BalanceChart() {
  const { transactions } = useFinance();
  const [selectedMonth, setSelectedMonth] = useState("all");

  // Generate available months from transactions
  const availableMonths = useMemo(() => {
    const months = new Set();
    transactions.forEach((transaction) => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      months.add(monthKey);
    });
    return Array.from(months).sort().reverse();
  }, [transactions]);

  // Filter transactions by selected month
  const filteredTransactions = useMemo(() => {
    if (selectedMonth === "all") {
      return transactions;
    }
    return transactions.filter((transaction) => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      return monthKey === selectedMonth;
    });
  }, [transactions, selectedMonth]);

  // Calculate cumulative balance over time for filtered transactions
  const chartData = useMemo(() => {
    return filteredTransactions
      .slice()
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .reduce((acc, transaction) => {
        const lastBalance = acc.length > 0 ? acc[acc.length - 1].balance : 0;
        const newBalance =
          transaction.type === "income"
            ? lastBalance + transaction.amount
            : lastBalance - transaction.amount;
        acc.push({
          date: transaction.date,
          balance: newBalance,
        });
        return acc;
      }, []);
  }, [filteredTransactions]);

  // Format month for display
  const formatMonth = (monthKey) => {
    if (monthKey === "all") return "All Months";
    const [year, month] = monthKey.split("-");
    const date = new Date(parseInt(year), parseInt(month) - 1, 1);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "long" });
  };

  // Handle empty state
  if (chartData.length === 0) {
    return (
      <Card className="min-h-[300px] lg:min-h-[320px] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            No data available for {formatMonth(selectedMonth).toLowerCase()}
          </p>
          {selectedMonth !== "all" && (
            <button
              onClick={() => setSelectedMonth("all")}
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              View all months
            </button>
          )}
        </div>
      </Card>
    );
  }

  return (
    <Card className="min-h-[300px] lg:min-h-[320px]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Balance Trend
        </h3>
        <select
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        >
          <option value="all">All Months</option>
          {availableMonths.map((month) => (
            <option key={month} value={month}>
              {formatMonth(month)}
            </option>
          ))}
        </select>
      </div>

      <div className="h-[240px] lg:h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              className="dark:stroke-gray-700"
            />
            <XAxis
              dataKey="date"
              tickFormatter={(date) =>
                new Date(date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })
              }
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis stroke="#6b7280" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
              formatter={(value) => [`$${value.toLocaleString()}`, "Balance"]}
              labelFormatter={(label) =>
                new Date(label).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              }
            />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
});
