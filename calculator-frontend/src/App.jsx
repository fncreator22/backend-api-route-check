import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from "react-router-dom";

import Calculator from "./pages/Calculator";
import History from "./pages/History";
import About from "./pages/About";

import "./App.css";

function App() {

  return (
    <BrowserRouter>

      <div className="navbar">

        <Link to="/">Calculator</Link>

        <Link to="/history">History</Link>

        <Link to="/about">About</Link>

      </div>

      <Routes>

        <Route
          path="/"
          element={<Calculator />}
        />

        <Route
          path="/history"
          element={<History />}
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;