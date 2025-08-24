import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listProducts, deleteProduct } from "../api/products";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => { listProducts().then(setProducts); }, []);

  const onDelete = async (id) => {
    if (!confirm("Delete this item?")) return;
    await deleteProduct(id);
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div>
      <h2>All Products</h2>
      <div className="mb-3">
        <Link to="/create" className="btn btn-primary">+ New</Link>
      </div>
      <table className="table table-bordered">
        <thead>
          <tr><th>ID</th><th>Title</th><th>Artist</th><th>Year</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.title}</td>
              <td>{p.artist}</td>
              <td>{p.year}</td>
              <td>
                <Link to={`/edit/${p.id}`} className="btn btn-sm btn-outline-secondary me-2">Edit</Link>
                <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr><td colSpan="5" className="text-center">No products yet.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
