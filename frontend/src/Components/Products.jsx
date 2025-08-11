import React from "react";
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const token = JSON.parse(localStorage.getItem("token"));
  const authHeader = `Bearer ${token}`;
  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    let result = await fetch("http://localhost:5000/products", {
      headers: {
        Authorization: authHeader,
      },
    });
    result = await result.json();
    setProducts(result);
  };

  const deleteProduct = async (id) => {
    let result = await fetch(`http://localhost:5000/product/${id}`, {
      method: "delete",
      headers: {
        Authorization: authHeader,
      },
    });
    result = await result.json();
    if (result) {
      getProducts();
    }
  };

  const searchHandle = async (e) => {
    let key = e.target.value;
    if (key) {
      let result = await fetch(`http://localhost:5000/search/${key}`, {
        headers: {
          Authorization: authHeader,
        },
      });

      result = await result.json();
      if (result) {
        setProducts(result);
      }
    } else {
      getProducts();
    }
  };
  return (
    <div className="product-list-container text-center">
      <h1 className="text-center mb-3">Product List</h1>
      <input
        type="search"
        className="mt-2 mb-4 w-25 rounded-0"
        onChange={searchHandle}
        placeholder="Search Product"
      />
      <ul>
        <li>S. No</li>
        <li>Name</li>
        <li>Price</li>
        <li>Category</li>
        <li>Company</li>
        <li className="!w-[200px]">Operations</li>
      </ul>

      {products.length > 0 ? (
        products.map((item, index) => (
          <ul key={index}>
            <li>{index + 1}</li>
            <li>{item.name}</li>
            <li>${item.price}</li>
            <li>{item.category}</li>
            <li>{item.company}</li>
            <li className="!w-[200px]">
              <button
                onClick={() => deleteProduct(item._id)}
                className="btn btn-danger me-2"
              >
                Delete
              </button>
              <button className="btn btn-success">
                {" "}
                <NavLink
                  className="text-white !no-underline"
                  to={`/updateProduct/${item._id}`}
                >
                  Update
                </NavLink>
              </button>
            </li>
          </ul>
        ))
      ) : (
        <h1 className="mt-4 text-danger">No Result Found!</h1>
      )}
    </div>
  );
}

export default Products;
