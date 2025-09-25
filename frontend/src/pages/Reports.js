import React, { useEffect, useState } from "react";

const Reports = () => {
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/reports")
      .then((res) => res.json())
      .then((data) => setReport(data))
      .catch((err) => console.error("Error fetching reports:", err));
  }, []);

  if (!report) return <p>Loading reports...</p>;

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px", color: "#2c3e50" }}>
        Reports
      </h1>

      {/* Summary Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            backgroundColor: "#3498db",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h3>Total Sales</h3>
          <p style={{ fontSize: "20px" }}>{report.totalSales}</p>
        </div>
        <div
          style={{
            backgroundColor: "#2ecc71",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h3>Total Profit</h3>
          <p style={{ fontSize: "20px" }}>M{report.totalProfit || 0}</p>
        </div>
        <div
          style={{
            backgroundColor: "#e67e22",
            color: "white",
            padding: "20px",
            borderRadius: "10px",
            width: "250px",
            textAlign: "center",
          }}
        >
          <h3>Most Bought</h3>
          <p style={{ fontSize: "20px" }}>
            {report.mostFrequent || "N/A"}
          </p>
        </div>
      </div>

      {/* Transactions Table */}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#f9f9f9",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <thead style={{ backgroundColor: "#2c3e50", color: "white" }}>
          <tr>
            <th style={{ padding: "12px" }}>Name</th>
            <th style={{ padding: "12px" }}>Category</th>
            <th style={{ padding: "12px" }}>Stock</th>
            <th style={{ padding: "12px" }}>Sold</th>
            <th style={{ padding: "12px" }}>Profit</th>
          </tr>
        </thead>
        <tbody>
          {report.transactions.map((p, i) => (
            <tr
              key={p.id}
              style={{
                backgroundColor: i % 2 === 0 ? "#ecf0f1" : "white",
                textAlign: "center",
              }}
            >
              <td style={{ padding: "10px" }}>{p.name}</td>
              <td style={{ padding: "10px" }}>{p.category}</td>
              <td style={{ padding: "10px" }}>{p.quantity}</td>
              <td style={{ padding: "10px" }}>{p.sold || 0}</td>
              <td style={{ padding: "10px" }}>
                M{(p.sold || 0) * ((p.price || 0) - (p.cost || 0))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Reports;
