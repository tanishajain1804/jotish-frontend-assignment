import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Lists from "./pages/Lists";
import Details from "./pages/Details";
import PhotoResults from "./pages/PhotoResults";
import BarGraph from "./pages/BarGraph";
import "./styles.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/list" element={<Lists />} />
        <Route path="/details" element={<Details />} />
        <Route path="/photo" element={<PhotoResults />} />
        <Route path="/bargraph" element={<BarGraph />} />
      </Routes>
    </Router>
  );
}

export default App;
