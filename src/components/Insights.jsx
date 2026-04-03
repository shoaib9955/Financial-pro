import { memo } from "react";
import { useFinance } from "../hooks/useFinance";
import { Card } from "./Card";
import { TrendingUp, Calendar, DollarSign } from "lucide-react";

export const Insights = memo(function Insights() {
  const { transactions, totalIncome, totalExpenses } = useFinance();

  // Calculate highest spending category
  const expensesByCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const highestSpendingCategory = Object.entries(expensesByCategory).sort(
    (a, b) => b[1] - a[1],
  )[0];

  // Calculate monthly comparison
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const previousMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const previousMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const getMonthExpenses = (month, year) =>
    transactions
      .filter((t) => {
        const date = new Date(t.date);
        return (
          date.getMonth() === month &&
          date.getFullYear() === year &&
          t.type === "expense"
        );
      })
      .reduce((acc, t) => acc + t.amount, 0);

  const currentMonthExpenses = getMonthExpenses(currentMonth, currentYear);
  const previousMonthExpenses = getMonthExpenses(
    previousMonth,
    previousMonthYear,
  );

  const expenseChange =
    previousMonthExpenses > 0
      ? ((currentMonthExpenses - previousMonthExpenses) /
          previousMonthExpenses) *
        100
      : 0;

  // Calculate savings rate
  const savingsRate =
    totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
            <TrendingUp className="w-5 h-5 text-red-600 dark:text-red-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Highest Spending
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {highestSpendingCategory ? highestSpendingCategory[0] : "N/A"}
            </p>
            <p className="text-sm text-red-600">
              $
              {highestSpendingCategory
                ? highestSpendingCategory[1].toLocaleString()
                : "0"}
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
            <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Monthly Comparison
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {expenseChange > 0 ? "↑" : "↓"}{" "}
              {Math.abs(expenseChange).toFixed(1)}%
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              vs last month
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
            <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Savings Rate
            </p>
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {savingsRate.toFixed(1)}%
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              of income saved
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
});
