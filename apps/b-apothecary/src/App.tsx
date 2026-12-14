import { Routes, Route } from "react-router-dom";
import { useProducts } from "@shared/lib/data";
import { useStore } from "@shared/lib/store";

function Home() {
  const products = useProducts();
  const { formatPrice } = useStore();
  return <main className="p-8"><h1 className="text-3xl">Mount Kailash</h1><ul>{products.slice(0, 5).map((p) => <li key={p.id}>{p.name} {formatPrice(p)}</li>)}</ul></main>;
}
export default function App() { return <Routes><Route path="*" element={<Home />} /></Routes>; }
