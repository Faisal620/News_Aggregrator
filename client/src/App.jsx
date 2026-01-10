import { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import AllNews from "./components/AllNews";
import TopHeadlines from "./components/TopHeadlines";
import CountryNews from "./components/CountryNews";

import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  // NEW: theme state
  const [darkMode, setDarkMode] = useState(false);

  // NEW: apply dark/light theme to <body>
  useEffect(() => {
    document.body.classList.remove("light-theme", "dark-theme");

    if (darkMode) {
      document.body.classList.add("dark-theme");
    } else {
      document.body.classList.add("light-theme");
    }
  }, [darkMode]);

  return (
    <div className="w-full">
      <BrowserRouter>
        
        {/* Pass theme toggle to Header */}
        <Header 
          darkMode={darkMode} 
          setDarkMode={setDarkMode} 
        />

        <Routes>
          <Route path="/" element={<AllNews />} />
          <Route path="/top-headlines/:category" element={<TopHeadlines />} />
          <Route path="/country/:iso" element={<CountryNews />} />
        </Routes>

      </BrowserRouter>
    </div>
  );
}

export default App;
