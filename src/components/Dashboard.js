import React, { useEffect, useState } from "react";
import "./dashboard.css";
import { useNavigate } from "react-router-dom"; // ✅ ADDED

import {
  LineChart, Line, XAxis, YAxis, Tooltip
} from "recharts";

import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const Dashboard = () => {

  const navigate = useNavigate(); // ✅ ADDED

  const [data, setData] = useState({});
  const [transactions, setTransactions] = useState([]);

  const load = () => {
    fetch("http://localhost:8088/api/dashboard")
      .then(res => res.json())
      .then(setData)
      .catch(err => console.log(err));

    fetch("http://localhost:8088/api/transactions")
      .then(res => res.json())
      .then(setTransactions)
      .catch(err => console.log(err));
  };

  useEffect(() => {
    load();
  }, []);

  // 📈 Graph Data (cumulative)
  let total = 0;
  const graphData = transactions.map((t, i) => {
    total += t.price * t.quantity;
    return { name: "T" + (i + 1), value: total };
  });

  // 🟢 Profit %
  const profitPercent = data.totalInvestment
    ? ((data.profit / data.totalInvestment) * 100).toFixed(0)
    : 0;

  return (
    <div className="dashboard">

      {/* TOP CARDS */}
      <div className="cards">
        <div className="card">
          <p>Total Investment</p>
          <h2>₹{data.totalInvestment || 0}</h2>
        </div>

        <div className="card">
          <p>Current Value</p>
          <h2>₹{data.currentValue || 0}</h2>
        </div>

        <div className="card profit">
          <p>Profit</p>
          <h2>₹{data.profit || 0}</h2>
        </div>
      </div>

      {/* ADD BOX */}
      <div
        className="add-box"
        onClick={() => navigate("/add")} // ✅ WORKING CLICK
      >
        + Add Investment
      </div>

      {/* GRAPH + CIRCLE */}
      <div className="charts">

        {/* 📈 GRAPH */}
        <div className="chart-card">
          <h3>Portfolio Growth</h3>
          <LineChart width={500} height={250} data={graphData}>
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#00C49F" />
          </LineChart>
        </div>

        {/* 🟢 CIRCLE */}
        <div className="chart-card small">
          <div style={{ width: 120, height: 120 }}>
            <CircularProgressbar
              value={profitPercent}
              text={`${profitPercent}%`}
              styles={{
                path: { stroke: "#22c55e" },
                text: { fill: "white", fontSize: "16px" },
                trail: { stroke: "#1f2a40" }
              }}
            />
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;