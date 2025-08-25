import { useState } from "react";
import "./App.css";

function App() {
  let [inp, setInp] = useState("");
  let [sel, setSel] = useState("income");
  let [transactions, setTransactions] = useState([]);

  let income = transactions.reduce((previous, current) => {
    return current.sel === "income" ? previous + Number(current.inp) : previous;
  }, 0);

  let expense = transactions.reduce((previous, current) => {
    return current.sel === "expense" ? previous + Number(current.inp) : previous;
  }, 0);

  let balance = income - expense;

  function handleInput(e) {
    setInp(e.target.value);
  }

  function handleSelect(e) {
    setSel(e.target.value);
  }

  function addExpense() {
    if (!inp) return; 
    setTransactions([...transactions, { inp, sel }]);
    setInp("");
    setSel("income");
  }

  return (
    <>
      <h1>Expense Management System</h1>
      <hr />
      <br />

      <p>Total Income = {income} </p>
      <p>Total Expense = {expense}</p>
      <p>Balance = {balance} </p>

      <br />
      <input
        value={inp}
        onChange={handleInput}
        type="number"
        placeholder="Enter amount"
      />

      <select value={sel} onChange={handleSelect}>
        <option value="income">income</option>
        <option value="expense">expense</option>
      </select>
      <button onClick={addExpense}>Submit</button>

      <hr />

      <ul>
        {transactions.map((value, index) => {
          return (
            <li key={index}>
              {value.inp} --- {value.sel}
            </li>
          );
        })}
      </ul>

    </>
  );
}

export default App;
