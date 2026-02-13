import { useState } from "react";
import "./styles.css";

import PatientDashboard from "./Pages/PatientDashboard";

import DoctorDashboard from "./pages/DoctorDashboard";
import Login from "./pages/Login";

function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && <Login setPage={setPage} />}
      {page === "patient" && <PatientDashboard />}
      {page === "doctor" && <DoctorDashboard />}
    </>
  );
}

export default App;
