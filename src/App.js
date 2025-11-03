import React, { useState } from "react";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [input, setInput] = useState({ name: "", amount: "" });

  const addExpense = () => {
    if (!input.name || !input.amount) return;
    setExpenses([...expenses, input]);
    setInput({ name: "", amount: "" });
  };

  const deleteExpense = (index) => {
    setExpenses(expenses.filter((_, i) => i !== index));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>💰 Expense Tracker</h1>
      <input
        type="text"
        placeholder="Expense Name"
        value={input.name}
        onChange={(e) => setInput({ ...input, name: e.target.value })}
      />
      <input
        type="number"
        placeholder="Amount"
        value={input.amount}
        onChange={(e) => setInput({ ...input, amount: e.target.value })}
      />
      <button onClick={addExpense}>Add Expense</button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {expenses.map((expense, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            {expense.name} - LKR {expense.amount}{" "}
            <button onClick={() => deleteExpense(index)}>❌</button>
          </li>
        ))}
      </ul>
      <h3>Total: LKR {expenses.reduce((a, c) => a + Number(c.amount), 0)}</h3>
    </div>
  );
}

export default App;
