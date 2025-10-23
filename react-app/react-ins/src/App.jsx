import React from "react";
import Compo from "./components/CompoOne.jsx";
import Todo from "./components/Todo.jsx";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./components/About.jsx";
import PropsHandle from "./components/PropsHandle.jsx";
import NavBar from "./components/NavBar.jsx";
const App = () => {
  return (
    <div>
      <NavBar />
      <BrowserRouter>
        <ul>
          <li>
            <Link to={"/"}>About</Link>
          </li>
          <li>
            <Link to={"/component1"}>Component 1</Link>
          </li>
          <li>
            <Link to={"/propshandle"}>Props Handle</Link>
          </li>
        </ul>
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/component1" element={<Compo />} />
          <Route path="/propshandle" element={<PropsHandle />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
