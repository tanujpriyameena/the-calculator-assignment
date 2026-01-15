import { useState } from "react";
import "./App.css";

function App() {
  // Storing the first number, operator, and then number 2
  const [firstNumber, setFirstNumber] = useState("");
  const [operator, newOp] = useState("");
  //next set
  const [secondNumber, setSecondNumber] = useState("");
  const [finalResult, setResult] = useState("");

  // This handles the number clicks
  const handleNumberClick = (value) => {
    // If operator is not chosen yet, we build number 1
    if (operator === "") {
      setFirstNumber(firstNumber + value);
    } 
    // Otherwise, we move on to the second
    else {
      setSecondNumber(secondNumber + value);
    }
  };

  // This handles the operators, similarly
  const whenOpClick = (opVal) => {
    newOp(opVal);
  };

  // Now we're calculating
  const calculate = () => {
    const num1 = Number(firstNumber);
    const num2 = Number(secondNumber);
    let calculatedResult = 0;

    if (operator === "+") {
      calculatedResult = num1 + num2;
    } else if (operator === "-") {
      calculatedResult = num1 - num2;
    } else if (operator === "*") {
      calculatedResult = num1 * num2;
    } else if (operator === "/") {
      calculatedResult = num1 / num2;
    }

    // our new result
    setResult(calculatedResult);
  };

  // Clear everything here...
  const clear = () => {
    setFirstNumber("");
    newOp("");
    setSecondNumber("");
    setResult("");
  };

  return (
    <div className="calculator">
      <h1>Vishwa's Simple Calculator</h1>

      {/* Display */}
      <input
        className="display"
        type="text"
        value={firstNumber + operator + secondNumber}
        readOnly
      />

      {/* The following are number buttons */}
      {/* They're formatted intentionally, such that you get a calculator 'feel' */}
      <div className="button-row">
        <button className="number-btn" onClick={() => handleNumberClick("1")}>1</button>
        <button className="number-btn" onClick={() => handleNumberClick("2")}>2</button>
        <button className="number-btn" onClick={() => handleNumberClick("3")}>3</button>
      </div>

      <div className="button-row">
        <button className="number-btn" onClick={() => handleNumberClick("4")}>4</button>
        <button className="number-btn" onClick={() => handleNumberClick("5")}>5</button>
        <button className="number-btn" onClick={() => handleNumberClick("6")}>6</button>
      </div>

      <div className="button-row">
        <button className="number-btn" onClick={() => handleNumberClick("7")}>7</button>
        <button className="number-btn" onClick={() => handleNumberClick("8")}>8</button>
        <button className="number-btn" onClick={() => handleNumberClick("9")}>9</button>
      </div>

      <div className="button-row">
        <button className="number-btn" onClick={() => handleNumberClick("0")}>0</button>
      </div>

      {/* operators! */}
      <div className="button-row">
        <button className="operator-btn" onClick={() => whenOpClick("+")}>+</button>
        <button className="operator-btn" onClick={() => whenOpClick("-")}>-</button>
        <button className="operator-btn" onClick={() => whenOpClick("*")}>*</button>
        <button className="operator-btn" onClick={() => whenOpClick("/")}>/</button>
      </div>

      {/* Here are our final buttons to calculate. */}
      <div className="button-row">
        <button className="equals-btn" onClick={calculate}>=</button>
        <button className="clear-btn" onClick={clear}>Clear</button>
      </div>

      {/* The final result is shown here: */}
      <div className="result">Result: {finalResult}</div>
    </div>
  );
}

export default App;
