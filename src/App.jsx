import { useState } from "react";
import ExpenseForm from "./ExpenseForm";
import ExpenseList from "./ExpenseList";
import Charts from "./Charts";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [budget] = useState(5000);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="container">
      <h1 className="title">Finance Tracker</h1>

      <div className="cards">
        <div className="card">
          <h3>Monthly Overview</h3>
          <p>Budget: ₹{budget}</p>
          <p>Total Spent: ₹{total}</p>
          {total > budget && (
            <p className="warning">⚠ Budget Limit Exceeded!</p>
          )}
        </div>

        <div className="card">
          <ExpenseForm setExpenses={setExpenses} />
        </div>

        <div className="card">
          <ExpenseList expenses={expenses} />
        </div>
      </div>

      <div className="card" style={{ marginTop: 20 }}>
        <Charts expenses={expenses} />
      </div>
    </div>
  );
}
