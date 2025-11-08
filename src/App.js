import React from "react";
import Calendar from "./components/Calendar"; // Import Calendar component

function App() {
  return (
    <div className="App">
      <h1 style={{ textAlign: "center", marginTop: "10px" }}>📅 My Calendar</h1>
      <Calendar /> {/* Display the calendar */}
    </div>
  );
}

export default App;
