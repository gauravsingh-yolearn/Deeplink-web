"use client";

import { useProducts } from "../../hooks/useProducts";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import Link from "next/link";

export default function ProductsPage() {
  const { data, loading } = useProducts();
  const { addToCart } = useContext(CartContext);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Products</h1>

      {data.map((product: any) => (
        <div key={product.id} className="card">
          <img src={product.thumbnail} width={120} />

          <h3>{product.title}</h3>
          <p>₹ {product.price}</p>

          <Link href={`/product/${product.id}`}>
            <button className="button">View Details</button>
          </Link>

          <button
            className="button"
            onClick={() => addToCart(product)}
            style={{ marginLeft: 10 }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>

  );
}
