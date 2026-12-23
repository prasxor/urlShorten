import Navbar from "./components/Navbar";
import Home from "./components/pages/Home";
import { useState, useEffect, useCallback } from "react";

function App() {
  const [links, setLinks] = useState(() => {
    return JSON.parse(localStorage.getItem("links") || "[]");
  });

  const fetchLinks = useCallback(async () => {
    try {
      const res = await fetch("http://localhost:8000");

      if (!res.ok) {
        throw new Error("Failed to fetch links");
      }
      const data = await res.json();

      setLinks(data);

      localStorage.setItem("links", JSON.stringify(data));
    } catch (err) {
      console.error(err.message);
    }
  }, []);

  useEffect(() => {
    fetchLinks();

    const interval = setInterval(() => {
      fetchLinks();
    }, 10000);

    return () => clearInterval(interval);
  }, [fetchLinks]);

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[#0D131E] text-[#F5F7FA]">
      <Navbar />
      <Home links={links} fetchLinks={fetchLinks} />
    </div>
  );
}

export default App;
