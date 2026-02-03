export default function ExpenseList({ expenses }) {
  return (
    <div>
      <h3>Expenses</h3>
      {expenses.length === 0 && <p>No expenses yet</p>}
      <ul>
        {expenses.map((e, i) => (
          <li key={i}>
            {e.category} — ₹{e.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}
