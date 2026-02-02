import { useState } from "react";
import Calendar from "./components/Calendar";
import "./styles/calendar.css";

function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={`app ${dark ? "dark" : ""}`}>
      <Calendar dark={dark} setDark={setDark} />
    </div>
  );
}

export default App;
