import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProduct, createProduct, updateProduct } from "../api/products";

export default function ProductForm() {
  const [form, setForm] = useState({ title: "", artist: "", year: "" });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => { if (id) getProduct(id).then(setForm); }, [id]);

  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (id) await updateProduct(id, form);
    else    await createProduct(form);
    navigate("/");
  };

  return (
    <div>
      <h2>{id ? "Edit" : "Add"} Product</h2>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input name="title" className="form-control" value={form.title} onChange={onChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Artist</label>
          <input name="artist" className="form-control" value={form.artist} onChange={onChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Year</label>
          <input name="year" className="form-control" value={form.year} onChange={onChange} required />
        </div>
        <button className="btn btn-success" type="submit">Save</button>
      </form>
    </div>
  );
}
