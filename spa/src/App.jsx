import { Routes, Route } from "react-router-dom";
import Home from "./pages/home.jsx";
import Details from "./pages/details.jsx";
import './App.scss';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />}></Route>
      <Route path="/personagem/:nome" element={<Details />}></Route>
    </Routes>
  )
}

export default App;