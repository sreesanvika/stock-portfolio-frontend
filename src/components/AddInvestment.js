import React, { useState } from "react";
import "./AddInvestment.css";

const AddInvestment = ({ refresh }) => {

  const [form, setForm] = useState({
    stock: "",
    quantity: "",
    price: "",
    type: "BUY"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();

    fetch("http://localhost:8088/api/investments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    })
    .then(() => {
      alert("Saved successfully!");
      refresh && refresh();
    })
    .catch(err => console.log(err));
  };

  return (
    <div className="add-container">

      <h2>Add Investment</h2>
      <p>Enter stock details to track your portfolio</p>

      <form onSubmit={submit} className="form-card">

        <div className="row">
          <div className="input-group">
            <label>Stock Name</label>
            <input name="stock" placeholder="e.g. TCS" onChange={handleChange} />
          </div>

          <div className="input-group">
            <label>Quantity</label>
            <input type="number" name="quantity" onChange={handleChange} />
          </div>
        </div>

        <div className="row">
          <div className="input-group">
            <label>Price</label>
            <input type="number" name="price" onChange={handleChange} />
          </div>

          <div className="input-group">
            <label>Type</label>
            <select name="type" onChange={handleChange}>
              <option value="BUY">BUY</option>
              <option value="SELL">SELL</option>
            </select>
          </div>
        </div>

        <button type="submit" className="save-btn">
          Save Investment
        </button>

      </form>
    </div>
  );
};

export default AddInvestment;