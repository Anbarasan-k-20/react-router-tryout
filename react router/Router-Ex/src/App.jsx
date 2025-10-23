import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import About from "./components/About";
import Home from "./components/Home";
import Contact from "./components/Contact";
import Profile from "./components/Profile";
import NavBar from "./components/NavBar";
import Todo from "./components/Todo";
const App = () => {
  // let id = "StarBoy";
  return (
    <>
      <div className=".container">
        <BrowserRouter>
          {/* <ul>
          <li>
            <Link to="/">About</Link>
          </li>
          <li>
            <Link to={`/home/${id}`}>Home</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
          <li>
            <Link to="/todoapp">Todo-App</Link>
          </li>
          <li>
            <Link to="/profile">Profile</Link>
          </li>
        </ul> */}
          <NavBar />
          <Routes>
            <Route path="/" element={<About />}>
              <Route path="profile" element={<Profile />} />
            </Route>
            <Route path="/home/:id" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/todoapp" element={<Todo />} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
};

export default App;
