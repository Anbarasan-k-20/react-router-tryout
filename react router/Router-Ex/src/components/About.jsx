import React from "react";
import { Outlet } from "react-router-dom";

const About = () => {
  return (
    <div>
      <h1>About Page</h1>
      <Outlet />
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, quo
        dignissimos. Dignissimos aperiam quae, debitis explicabo minus delectus
        nihil deserunt est magni architecto dolore quaerat ut reprehenderit
        illum unde amet veniam iure officia vero? Repellendus debitis blanditiis
        itaque suscipit aspernatur autem, minus recusandae facilis doloremque,
        ullam vel omnis sequi dolores.
      </p>
    </div>
  );
};

export default About;
