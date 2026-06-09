import "./App.css";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [darkMode, setDarkMode] = useLocalStorage("darkMode", false);

  return (
    <div className={darkMode ? "dark container" : "light container"}>
      <h1>Dark Mode Preference Saver</h1>

      <p>
        Current Mode: {darkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}
      </p>

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Mode
      </button>
    </div>
  );
}

export default App;