"use client";

import { useParams } from "next/navigation";
import { useProduct } from "../../../hooks/useProduct";

export default function ProductDetailPage() {
  const params = useParams();
  const { data, loading } = useProduct(params.id as string);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="card">
      <img src={data.thumbnail} width={200} />
      <h1>{data.title}</h1>
      <p>{data.description}</p>
      <p>₹ {data.price}</p>
    </div>
  );
}
