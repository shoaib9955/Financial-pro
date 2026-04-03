import { cn } from '../utils/helpers';

export function Select({ className, children, ...props }) {
  return (
    <select
      className={cn(
        'w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
