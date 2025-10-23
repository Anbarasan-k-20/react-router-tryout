import React from "react";
import { useParams } from "react-router-dom";

const Home = () => {
  let { id } = useParams();

  return (
    <div className="container">
      <h1>Home Page {id}</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi, quo
        dignissimos. Dignissimos aperiam quae, debitis explicabo minus delectus
        nihil deserunt est magni architecto dolore quaerat ut reprehenderit
        illum unde amet veniam iure officia vero? Repellendus debitis blanditiis
        itaque suscipit aspernatur autem, minus recusandae facilis doloremque,
        ullam vel omnis sequi dolores.
      </p>
      <h1>Home Page 2</h1>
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

export default Home;
