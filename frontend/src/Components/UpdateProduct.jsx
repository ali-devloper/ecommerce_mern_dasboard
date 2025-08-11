import React from "react";
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function UpdateProduct() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [company, setCompany] = useState("");
  const params = useParams();
  const token = JSON.parse(localStorage.getItem("token"));
  const authHeader = `Bearer ${token}`;
  useEffect(() => {
    getProductDetails();
  }, []);

  const getProductDetails = async () => {
    let result = await fetch(`http://localhost:5000/product/${params.id}`, {
      headers: {
        Authorization: authHeader,
      },
    });
    result = await result.json();
    setPrice(result.price);
    setName(result.name);
    setCategory(result.category);
    setCompany(result.company);
  };

  const updateProduct = async () => {
    let result = await fetch(`http://localhost:5000/product/${params.id}`, {
      method: "Put",
      body: JSON.stringify({ name, price, category, company }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    result = await result.json();
    navigate("/products");
  };
  return (
    <div className="signup-wrapper">
      <h1 className="text-center mb-4">Update Product</h1>

      <input
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
        placeholder="Enter Product Name"
        type="text"
      />

      <input
        value={price}
        onChange={(e) => {
          setPrice(e.target.value);
        }}
        placeholder="Enter Product Price"
        type="number"
      />

      <input
        value={category}
        onChange={(e) => {
          setCategory(e.target.value);
        }}
        placeholder="Enter Product Category"
        type="text"
      />

      <input
        value={company}
        onChange={(e) => {
          setCompany(e.target.value);
        }}
        placeholder="Enter Product Company"
        type="text"
      />

      <button
        onClick={updateProduct}
        className="btn btn-primary w-25 m-auto mt-2"
      >
        Update
      </button>
    </div>
  );
}

export default UpdateProduct;
