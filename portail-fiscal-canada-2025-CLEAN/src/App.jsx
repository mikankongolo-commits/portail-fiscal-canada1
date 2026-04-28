import { useState } from "react";

export default function App() {
  const [income, setIncome] = useState(0);
  const [province, setProvince] = useState("QC");
  const [result, setResult] = useState(null);

  const calc = () => {
    const federal = income * 0.15;
    const provincial = income * (province === "QC" ? 0.3 : 0.26);
    setResult(federal + provincial);
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#b91c1c",
      fontFamily: "Arial"
    }}>
      <div style={{
        background: "white",
        padding: 20,
        borderRadius: 12,
        width: 400
      }}>
        <h1 style={{ color: "#b91c1c" }}>Portail Fiscal Canada 2025</h1>

        <input
          type="number"
          placeholder="Revenu"
          value={income}
          onChange={(e) => setIncome(Number(e.target.value))}
          style={{ width: "100%", marginTop: 10, padding: 8 }}
        />

        <select
          value={province}
          onChange={(e) => setProvince(e.target.value)}
          style={{ width: "100%", marginTop: 10, padding: 8 }}
        >
          <option value="QC">Québec</option>
          <option value="ON">Ontario</option>
        </select>

        <button
          onClick={calc}
          style={{
            marginTop: 10,
            width: "100%",
            padding: 10,
            background: "black",
            color: "white"
          }}
        >
          Calculer
        </button>

        {result !== null && (
          <h2 style={{ marginTop: 20 }}>
            Impôt estimé: ${result.toFixed(2)}
          </h2>
        )}
      </div>
    </div>
  );
}
