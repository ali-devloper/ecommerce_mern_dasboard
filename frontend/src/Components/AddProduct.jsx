import React from "react";
import { useState,useEffect } from "react";

function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState(false);
    const token      = JSON.parse(localStorage.getItem("token"));   
  const authHeader = `Bearer ${token}`

  const addProduct = async ()=>{

    if(!name||!price||!category||!company)
    {
      setError(true)
      return false
    }
    const userId = JSON.parse(localStorage.getItem('user'))._id
    let result =  await fetch('http://localhost:5000/add-product',{
      method:'post',
      body:JSON.stringify({name,price,category,company,userId}),
      headers:{
        'Content-Type':'application/json',
         Authorization: authHeader
      }
    })
    result = await result.json()
    console.log(result)
    
    setName('')
    setPrice('')
    setCategory('')
    setCompany('')

    alert('Successfully Added!')
  }

  return (
    <>
      <div className="signup-wrapper">
        <h1 className="text-center mb-4">Add Product</h1>

        <input value={name} onChange={(e)=> {setName(e.target.value)} } placeholder="Enter Product Name" type="text" />
        {error && !name && <span className="invalid-input">Enter Valid Name</span>}
        <input value={price} onChange={(e)=> {setPrice(e.target.value)} } placeholder="Enter Product Price" type="number" />
        {error && !price && <span className="invalid-input">Enter Valid Price</span>}
        <input value={category} onChange={(e)=> {setCategory(e.target.value)} } placeholder="Enter Product Category" type="text" />
        {error && !category && <span className="invalid-input">Enter Valid Category</span>}

        <input value={company} onChange={(e)=> {setCompany(e.target.value)} } placeholder="Enter Product Company" type="text" />
        {error && !company && <span className="invalid-input">Enter Valid Company</span>}

        <button onClick={addProduct} className="btn btn-primary w-25 m-auto mt-2">
          Add Product
        </button>
      </div>
    </>
  );
}

export default AddProduct;
