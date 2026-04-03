import { memo } from "react";
import { TransactionList } from "../components/TransactionList";

export const Transactions = memo(function Transactions() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">
        Transactions
      </h1>
      <TransactionList />
    </div>
  );
});
