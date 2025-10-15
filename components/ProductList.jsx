import { useEffect, useState } from "react";
import { ProductCard } from "./ProductCard";
import Skeleton from "./Skeleton";

export default function ProductList() {
  const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("all");
//   const [error, setError] = useState();

//   function handleFilterChange(event) {
//     setSelectedCategory(event.target.value);
//   }

  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch("https://dummyjson.com/products");
      const data = await response.json();
      setProducts(data.products);
    }

    fetchProducts();
  }, []); // Runs only once

  return (
    <ul>
      {products.map((product) => (
        <li key={product.id}>{product.title}</li>
      ))}
    </ul>
  );
}

