import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card"; //https://fake-store-api.mock.beeceptor.com/api/products
const Products = () => {
  useEffect(() => {
    fetch("https://fakestoreapi.com/products", {
      method: "GET",
    })
      .then((res) => res.json())
      // .then((data) => console.log(data))
      .then((data) => setProducts(data))
      .catch((err) => console.log(err));
  }, []);
  const [products, setProducts] = useState([]);
  return (
    <>
      <div className="container">
        {products.map((product) => (
          <Card
            className="d-flex align-center row"
            key={product.id}
            style={{ width: "18rem" }}
          >
            <Card.Img variant="top" src={product.image} />
            <Card.Body>
              <Card.Title>{product.title}</Card.Title>
              <Card.Text>{product.category}</Card.Text>
              <Card.Text>Catagory Id {product.description}</Card.Text>
              <Card.Text>Catagory Id {product.price}</Card.Text>
              <Button variant="primary">Add To Cart</Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </>
  );
};

export default Products;
