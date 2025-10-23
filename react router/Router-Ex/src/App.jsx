import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./components/About";
import Home from "./components/Home";
import Contact from "./components/Contact";
import Profile from "./components/Profile";
import NavBar from "./components/NavBar";
const App = () => {
  let id = "StarBoy";
  return (
    <>
      <NavBar />
      <BrowserRouter>
        <ul>
          <li>
            <Link to="/">About</Link>
          </li>
          <li>
            <Link to={`/home/${id}`}>Home</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
        <Routes>
          <Route path="/" element={<About />}>
            <Route path="profile" element={<Profile />} />
          </Route>
          <Route path="/home/:id" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
