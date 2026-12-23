
import Navbar from "./components/Navbar";
import Home from "./components/pages/Home";

function App() {
  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[#0D131E] text-[#F5F7FA]">
      <Navbar />
      <Home />
    </div>
  );
}

export default App;
