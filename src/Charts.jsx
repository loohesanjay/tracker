import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function Charts({ expenses }) {
  const categories = {};
  expenses.forEach(e => {
    categories[e.category] = (categories[e.category] || 0) + e.amount;
  });

  const data = {
    labels: Object.keys(categories),
    datasets: [
      {
        label: "Expenses",
        data: Object.values(categories),
        backgroundColor: ["red", "blue", "green", "orange"]
      }
    ]
  };

  return (
  <div>
    <h3 style={{ textAlign: "center" }}>Expense Charts</h3>
    <div style={{ maxWidth: 500, margin: "auto" }}>
      <Pie data={data} />
    </div>
    <div style={{ maxWidth: 500, margin: "auto", marginTop: 20 }}>
      <Bar data={data} />
    </div>
  </div>
);

}
