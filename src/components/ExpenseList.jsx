// ExpenseList.js
import React from "react";
import ExpenseItem from "./ExpenseItem";

function ExpenseList({ items }) {
  return (
    <ul>
      {items.map((expense) => (
        <ExpenseItem key={expense.id} title={expense.title} amount={expense.amount} />
      ))}
    </ul>
  );
}

export default ExpenseList;
