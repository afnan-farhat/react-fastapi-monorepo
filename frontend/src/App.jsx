import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/message`)
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(() => setMessage("Error"));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Frontend</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;