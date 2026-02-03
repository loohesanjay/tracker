import { useState } from "react";

export default function ExpenseForm({ setExpenses }) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  function addExpense() {
    if (!amount || !category) return;

    setExpenses(prev => [
      ...prev,
      { amount: Number(amount), category }
    ]);

    setAmount("");
    setCategory("");
  }

  return (
    <div>
      <h3>Add Expense</h3>

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={e => setAmount(e.target.value)}
      />

      <input
        placeholder="Category"
        value={category}
        onChange={e => setCategory(e.target.value)}
      />

      <button onClick={addExpense}>Add</button>
    </div>
  );
}
