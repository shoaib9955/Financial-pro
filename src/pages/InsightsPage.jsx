import { memo } from "react";
import { Insights } from "../components/Insights";
import { useFinance } from "../hooks/useFinance";
import { Card } from "../components/Card";

export const InsightsPage = memo(function InsightsPage() {
  const { transactions, totalIncome, totalExpenses, totalBalance } =
    useFinance();

  const expenseCategories = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const incomeCategories = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const avgTransactionAmount =
    transactions.length > 0
      ? (totalIncome + totalExpenses) / transactions.length
      : 0;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Financial Insights
      </h1>

      <Insights />

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Expense Breakdown
          </h3>
          <div className="space-y-3">
            {Object.entries(expenseCategories)
              .sort((a, b) => b[1] - a[1])
              .map(([category, amount]) => (
                <div
                  key={category}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                    {category}
                  </span>
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 sm:flex-none">
                    <div className="flex-1 sm:w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-500"
                        style={{
                          width: `${Math.min((amount / totalExpenses) * 100, 100)}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100 w-14 sm:w-16 text-right shrink-0">
                      ${amount.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
            Income Sources
          </h3>
          <div className="space-y-3">
            {Object.entries(incomeCategories)
              .sort((a, b) => b[1] - a[1])
              .map(([category, amount]) => (
                <div
                  key={category}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <span className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
                    {category}
                  </span>
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 sm:flex-none">
                    <div className="flex-1 sm:w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500"
                        style={{
                          width: `${Math.min((amount / totalIncome) * 100, 100)}%`,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100 w-14 sm:w-16 text-right shrink-0">
                      ${amount.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total Transactions
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            {transactions.length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Average Transaction
          </p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            ${avgTransactionAmount.toFixed(2)}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-gray-500 dark:text-gray-400">Net Worth</p>
          <p
            className={`text-2xl font-bold ${totalBalance >= 0 ? "text-green-600" : "text-red-600"}`}
          >
            ${totalBalance.toLocaleString()}
          </p>
        </Card>
      </div>
    </div>
  );
});
