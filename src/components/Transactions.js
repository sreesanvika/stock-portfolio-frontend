import React, { useEffect, useState } from "react";
import "./Transactions.css";

const Transactions = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = () => {
    fetch("http://localhost:8088/api/transactions")
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(err => {
        console.log(err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return (
    <div className="transactions-page">
      <h2 className="transactions-title">Transactions</h2>

      <div className="transactions-table">
        {loading ? (
          <p className="info-text">Loading...</p>
        ) : data.length === 0 ? (
          <p className="info-text">No transactions found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>Stock</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Date & Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {data.map((tx, index) => (
                <tr key={index}>
                  <td className={tx.type === "BUY" ? "buy" : "sell"}>
                    {tx.type}
                  </td>

                  <td>{tx.stock}</td>
                  <td>{tx.quantity}</td>
                  <td>₹{tx.price}</td>

                  <td>
                    {tx.dateTime
                      ? new Date(tx.dateTime).toLocaleString()
                      : "-"}
                  </td>

                  <td>
                    <span className="status-badge">
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Transactions;