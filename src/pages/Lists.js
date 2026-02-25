import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Lists() {

  const [data, setData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.post(
      "https://backend.jotish.in/backend_dev/gettabledata.php",
      {
        username: "test",
        password: "123456"
      }
    )
    .then((response) => {
      console.log("API RESPONSE:", response.data);

      
      setData(response.data.TABLE_DATA.data);
    })
    .catch((error) => {
      console.log(error);
    });

  }, []);

 return (
  <div className="list-page">
    <div className="list-container">

      <h2>Employee Dashboard</h2>

      <button
        className="graph-btn"
        onClick={() => navigate("/bargraph", { state: data })}
      >
        View Salary Bar Graph
      </button>

      {data.map((item, index) => (
        <div
          key={index}
          className="employee-card"
          onClick={() => navigate("/details", { state: item })}
        >
          <p><strong>Name:</strong> {item[0]}</p>
          <p><strong>Position:</strong> {item[1]}</p>
          <p><strong>City:</strong> {item[2]}</p>
          <p>
            <strong>Salary:</strong>{" "}
            <span className="salary-highlight">
              {item[5]}
            </span>
          </p>
        </div>
      ))}

    </div>
  </div>
);
}

export default Lists;