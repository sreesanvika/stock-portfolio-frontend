import React, { useEffect, useState } from "react";
import axios from "axios";
import "./portfolio.css";

const Portfolio = () => {
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8088/api/portfolio")
      .then((res) => {
        console.log("API DATA 👉", res.data);
        setStocks(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const getName = (s) => s.name;
  const getQty = (s) => s.qty;
  const getBuy = (s) => s.buy;
  const getCurrent = (s) => s.current;

  const totalInvestment = stocks.reduce(
    (sum, s) => sum + getBuy(s) * getQty(s),
    0
  );

  const currentValue = stocks.reduce(
    (sum, s) => sum + getCurrent(s) * getQty(s),
    0
  );

  const totalPL = currentValue - totalInvestment;

  return (
    <div className="main">
      <h1 className="title">Portfolio</h1>

      {/* Cards */}
      <div className="cards">
        <div className="card">
          <p>Total Investment</p>
          <h2>₹{totalInvestment}</h2>
        </div>

        <div className="card">
          <p>Current Value</p>
          <h2>₹{currentValue}</h2>
        </div>

        <div className={`card ${totalPL >= 0 ? "profit" : "loss"}`}>
          <p>Total P/L</p>
          <h2>₹{totalPL}</h2>
        </div>
      </div>

      {/* Table */}
      <div className="table-container">
        <h2>My Portfolio</h2>

        {stocks.length === 0 ? (
          <p className="no-data">No investments found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Stock</th>
                <th>Qty</th>
                <th>Buy Price</th>
                <th>Current Price</th>
                <th>Value</th>
                <th>P/L</th>
              </tr>
            </thead>

            <tbody>
              {stocks.map((s, i) => {
                const qty = getQty(s);
                const buy = getBuy(s);
                const current = getCurrent(s);

                const value = qty * current;
                const pl = (current - buy) * qty;

                return (
                  <tr key={i}>
                    <td>{getName(s)}</td>
                    <td>{qty}</td>
                    <td>₹{buy}</td>
                    <td>₹{current}</td>
                    <td>₹{value}</td>
                    <td className={pl >= 0 ? "profit" : "loss"}>
                      ₹{pl}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Portfolio;