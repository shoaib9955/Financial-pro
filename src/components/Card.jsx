import { cn } from "../utils/helpers";

export function Card({ children, className, ...props }) {
  return (
    <div
      className={`bg-white dark:bg-gray-800 rounded-xl border border-gray-200/50 dark:border-gray-700/50 shadow-sm hover:shadow-md dark:shadow-gray-900/10 transition-all duration-300 ease-out ${className || ""}`}
      {...props}
    >
      <div className="p-6">{children}</div>
    </div>
  );
}
