import { createContext, useReducer, useEffect } from "react";
import { generateMockTransactions } from "../data/mockData";

const initialState = {
  transactions: [],
  filters: {
    search: "",
    type: "all",
    sortBy: "date",
    sortOrder: "desc",
  },
  role: "viewer",
  darkMode: false,
  notification: null,
};

const actionTypes = {
  SET_TRANSACTIONS: "SET_TRANSACTIONS",
  ADD_TRANSACTION: "ADD_TRANSACTION",
  UPDATE_TRANSACTION: "UPDATE_TRANSACTION",
  DELETE_TRANSACTION: "DELETE_TRANSACTION",
  SET_FILTERS: "SET_FILTERS",
  SET_ROLE: "SET_ROLE",
  SET_DARK_MODE: "SET_DARK_MODE",
  TOGGLE_DARK_MODE: "TOGGLE_DARK_MODE",
};

function financeReducer(state, action) {
  switch (action.type) {
    case actionTypes.SET_TRANSACTIONS:
      return { ...state, transactions: action.payload };
    case actionTypes.ADD_TRANSACTION:
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };
    case actionTypes.UPDATE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t,
        ),
      };
    case actionTypes.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    case actionTypes.SET_FILTERS:
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case actionTypes.SET_ROLE:
      return { ...state, role: action.payload };
    case actionTypes.SET_DARK_MODE:
      return { ...state, darkMode: action.payload };
    case actionTypes.TOGGLE_DARK_MODE:
      return { ...state, darkMode: !state.darkMode };
    case actionTypes.SET_NOTIFICATION:
      return { ...state, notification: action.payload };
    case actionTypes.CLEAR_NOTIFICATION:
      return { ...state, notification: null };
    default:
      return state;
  }
}

const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState);

  useEffect(() => {
    try {
      const savedTransactions = localStorage.getItem("transactions");
      const savedRole = localStorage.getItem("role");
      const savedDarkMode = localStorage.getItem("darkMode");

      if (savedTransactions) {
        const parsed = JSON.parse(savedTransactions);
        if (Array.isArray(parsed) && parsed.length > 0) {
          dispatch({
            type: actionTypes.SET_TRANSACTIONS,
            payload: parsed,
          });
        } else {
          const mockData = generateMockTransactions();
          dispatch({ type: actionTypes.SET_TRANSACTIONS, payload: mockData });
        }
      } else {
        const mockData = generateMockTransactions();
        dispatch({ type: actionTypes.SET_TRANSACTIONS, payload: mockData });
      }

      if (savedRole) {
        dispatch({ type: actionTypes.SET_ROLE, payload: savedRole });
      }

      if (savedDarkMode) {
        dispatch({
          type: actionTypes.SET_DARK_MODE,
          payload: savedDarkMode === "true",
        });
      }
    } catch (error) {
      console.error("Error loading from localStorage:", error);
      const mockData = generateMockTransactions();
      dispatch({ type: actionTypes.SET_TRANSACTIONS, payload: mockData });
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("transactions", JSON.stringify(state.transactions));
    } catch (error) {
      console.error("Error saving transactions:", error);
    }
  }, [state.transactions]);

  useEffect(() => {
    localStorage.setItem("role", state.role);
  }, [state.role]);

  useEffect(() => {
    localStorage.setItem("darkMode", state.darkMode);
    if (state.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [state.darkMode]);

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: Date.now(),
    };
    dispatch({ type: actionTypes.ADD_TRANSACTION, payload: newTransaction });
  };

  const updateTransaction = (transaction) => {
    dispatch({ type: actionTypes.UPDATE_TRANSACTION, payload: transaction });
  };

  const deleteTransaction = (id) => {
    dispatch({ type: actionTypes.DELETE_TRANSACTION, payload: id });
  };

  const setFilters = (filters) => {
    dispatch({ type: actionTypes.SET_FILTERS, payload: filters });
  };

  const setRole = (role) => {
    dispatch({ type: actionTypes.SET_ROLE, payload: role });
    dispatch({
      type: actionTypes.SET_NOTIFICATION,
      payload: {
        message: `Switched to ${role === "admin" ? "Admin" : "Viewer"} mode`,
        type: "info",
      },
    });
  };

  const toggleDarkMode = () => {
    dispatch({ type: actionTypes.TOGGLE_DARK_MODE });
  };

  const clearNotification = () => {
    dispatch({ type: actionTypes.CLEAR_NOTIFICATION });
  };

  const filteredTransactions = state.transactions
    .filter((t) => {
      const matchesSearch =
        t.category.toLowerCase().includes(state.filters.search.toLowerCase()) ||
        t.description
          .toLowerCase()
          .includes(state.filters.search.toLowerCase());
      const matchesType =
        state.filters.type === "all" || t.type === state.filters.type;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      const multiplier = state.filters.sortOrder === "desc" ? -1 : 1;
      if (state.filters.sortBy === "date") {
        return multiplier * (new Date(a.date) - new Date(b.date));
      }
      if (state.filters.sortBy === "amount") {
        return multiplier * (a.amount - b.amount);
      }
      return 0;
    });

  const totalBalance = state.transactions.reduce((acc, t) => {
    return t.type === "income" ? acc + t.amount : acc - t.amount;
  }, 0);

  const totalIncome = state.transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = state.transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const value = {
    ...state,
    filteredTransactions,
    totalBalance,
    totalIncome,
    totalExpenses,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    setFilters,
    setRole,
    toggleDarkMode,
    clearNotification,
  };

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export { FinanceContext };
