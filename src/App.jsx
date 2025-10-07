// App.js
import React, { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseSummary from "./components/ExpenseSummary";


function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpenseHandler = (expense) => {
    setExpenses((prevExpenses) => [...prevExpenses, expense]);
  };

  const totalExpense = expenses.reduce((acc, cur) => acc + cur.amount, 0);

  return (
    <div>
      <h1>💰 Expense Tracker</h1>
      <ExpenseForm onAddExpense={addExpenseHandler} />
      <ExpenseList items={expenses} />
      <ExpenseSummary total={totalExpense} />
    </div>
  );
}

export default App;
