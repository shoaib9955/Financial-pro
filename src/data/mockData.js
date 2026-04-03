export const generateMockTransactions = () => {
  const generateDate = (daysAgo) => {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    return date.toISOString().split("T")[0];
  };

  const transactions = [
    // Recent transactions
    {
      id: 1,
      date: generateDate(0),
      amount: 5000,
      category: "Salary",
      type: "income",
      description: "Monthly salary",
    },
    {
      id: 2,
      date: generateDate(1),
      amount: 120,
      category: "Food",
      type: "expense",
      description: "Grocery shopping",
    },
    {
      id: 3,
      date: generateDate(2),
      amount: 45,
      category: "Travel",
      type: "expense",
      description: "Uber ride",
    },
    {
      id: 4,
      date: generateDate(3),
      amount: 200,
      category: "Shopping",
      type: "expense",
      description: "New shoes",
    },
    {
      id: 5,
      date: generateDate(4),
      amount: 80,
      category: "Entertainment",
      type: "expense",
      description: "Movie night",
    },
    {
      id: 6,
      date: generateDate(5),
      amount: 150,
      category: "Utilities",
      type: "expense",
      description: "Electric bill",
    },
    {
      id: 7,
      date: generateDate(6),
      amount: 3000,
      category: "Freelance",
      type: "income",
      description: "Project payment",
    },
    {
      id: 8,
      date: generateDate(7),
      amount: 60,
      category: "Food",
      type: "expense",
      description: "Lunch",
    },
    {
      id: 9,
      date: generateDate(8),
      amount: 500,
      category: "Rent",
      type: "expense",
      description: "Rent share",
    },
    {
      id: 10,
      date: generateDate(9),
      amount: 120,
      category: "Health",
      type: "expense",
      description: "Pharmacy",
    },

    // Previous month
    {
      id: 11,
      date: generateDate(35),
      amount: 5000,
      category: "Salary",
      type: "income",
      description: "Monthly salary",
    },
    {
      id: 12,
      date: generateDate(36),
      amount: 800,
      category: "Rent",
      type: "expense",
      description: "Monthly rent",
    },
    {
      id: 13,
      date: generateDate(38),
      amount: 200,
      category: "Food",
      type: "expense",
      description: "Groceries",
    },
    {
      id: 14,
      date: generateDate(40),
      amount: 150,
      category: "Travel",
      type: "expense",
      description: "Gas",
    },
    {
      id: 15,
      date: generateDate(42),
      amount: 300,
      category: "Shopping",
      type: "expense",
      description: "Clothes",
    },
    {
      id: 16,
      date: generateDate(45),
      amount: 100,
      category: "Entertainment",
      type: "expense",
      description: "Concert tickets",
    },
    {
      id: 17,
      date: generateDate(48),
      amount: 200,
      category: "Utilities",
      type: "expense",
      description: "Internet & phone",
    },
    {
      id: 18,
      date: generateDate(50),
      amount: 1500,
      category: "Investments",
      type: "income",
      description: "Dividend",
    },
    {
      id: 19,
      date: generateDate(52),
      amount: 250,
      category: "Education",
      type: "expense",
      description: "Online course",
    },
    {
      id: 20,
      date: generateDate(55),
      amount: 500,
      category: "Freelance",
      type: "income",
      description: "Consulting",
    },
  ];

  return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
};
