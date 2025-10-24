import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./components/About";
import Home from "./components/Home";
import Contact from "./components/Contact";
import Profile from "./components/Profile";
import NavBar from "./components/NavBar";
import Todo from "./components/Todo";
import Products from "./components/Products";
const App = () => {
  // let id = "StarBoy";
  return (
    <>
      <div className=".container">
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route path="/" element={<About />}>
              <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="/home/:id" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/todoapp" element={<Todo />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
};

export default App;
