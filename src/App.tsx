import { useState } from "react";
import "./App.css";


function App() {
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleClick = async () => {
    try {
      setLoading(true);

      const response = await fetch("http://localhost:3000/hello");
      const data = await response.json();
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate a delay
      setMessage(data.message);
    } catch (error) {
      console.error("Error fetching message:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div>
        <h1>
          <button
            className={loading ? "loading" : ""}
            onClick={handleClick}
            disabled={loading}
          >
            {loading ? "Loading..." : "Fetch Message"}
          </button>
          {message && <p>{message}</p>}
        </h1>
      </div>
    </>
  );
}

export default App;
