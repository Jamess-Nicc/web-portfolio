import Portfolio from "./components/portfolio";
import Navbar from "./components/navbar";
import Desktop from "./components/desktop";
import { useState } from "react";


export default function App() {

  const [view, setView] = useState("portfolio");

  return (
    <div>
      {view !== "desktop" && <Navbar />}

      {view === "portfolio" ? (
        <Portfolio onLaunch={() => setView("desktop")} />
      ) : (
        <Desktop onBack={() => setView("portfolio")} />
      )}
    </div>
  );
}