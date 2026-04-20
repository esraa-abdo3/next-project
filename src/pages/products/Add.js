"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddProduct() {
  const router = useRouter();

  const [form, setForm] = useState({
    title: "",
    price: "",
    thumbnail: "",
    rating: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          rating: Number(form.rating),
        }),
      });

      if (!res.ok) throw new Error("Error");

      alert("Product added ✅");

      router.push("/products"); 

    } catch (err) {
      console.error(err);
      alert("Error ❌");
    }

    setLoading(false);
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">

        <div className="col-md-6">
          <div className="card p-4 shadow">

            <h3 className="mb-4 text-center">➕ Add Product</h3>

            <form onSubmit={handleSubmit}>

              {/* title */}
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  className="form-control"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* price */}
              <div className="mb-3">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* image */}
              <div className="mb-3">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  className="form-control"
                  name="thumbnail"
                  value={form.thumbnail}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* rating */}
              <div className="mb-3">
                <label className="form-label">Rating</label>
                <input
                  type="number"
                  step="0.1"
                  className="form-control"
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                className="btn btn-success w-100"
                disabled={loading}
              >
                {loading ? "Adding..." : "Add Product"}
              </button>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}