import { useLocation } from "react-router-dom";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function BarGraph() {

  const location = useLocation();
  const dataFromList = location.state;

  if (!dataFromList) {
    return <h2>No Data Available</h2>;
  }

  // First 10 employees
  const firstTen = dataFromList.slice(0, 10);

  const chartData = {
    labels: firstTen.map(emp => emp[0]),
    datasets: [
      {
        label: "Salary",
        data: firstTen.map(emp =>
          parseInt(emp[5].replace(/[$,]/g, ""))
        ),
        backgroundColor: "rgba(75,192,192,0.6)"
      }
    ]
  };

  return (
  <div className="graph-page">
    <div className="container">

      <h2 style={{ textAlign: "center" }}>
        Salary Bar Graph (Top 10 Employees)
      </h2>

      <div style={{ width: "80%", margin: "40px auto" }}>
        <Bar data={chartData} />
      </div>

    </div>
  </div>
);
}

export default BarGraph;