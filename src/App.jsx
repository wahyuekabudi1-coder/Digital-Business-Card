import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import BusinessCard from "./components/BusinessCard";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BusinessCard />} />
          <Route path="/card" element={<BusinessCard />} />
          <Route path="*" element={<BusinessCard />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
