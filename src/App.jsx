import React, { useState } from "react";

function App() {
  const [value, setValue] = useState("");

  const handleButtonClick = (e) => {
    const val = e.target.value;

    if (val === "+/-") {
      const parts = value.split(/([+\-*/])/); 
      const last = parts.pop();
      if (!last) return;

      const toggled = last.startsWith("-") ? last.slice(1) : "-" + last;
      setValue(parts.join("") + toggled);
      return;
    }

    if (val === "%") {
      setValue(value + "/100");
      return;
    }

    if (val === "()") {
      const open = (value.match(/\(/g) || []).length;
      const close = (value.match(/\)/g) || []).length;

      if (open === close || value.endsWith("(") || value === "") {
        setValue(value + "(");
      } else {
        setValue(value + ")");
      }
      return;
    }

    setValue(value + val);
  };

  const handleClear = () => {
    setValue("");
  };

  const handleEquals = () => {
    try {
      const result = eval(value);
      setValue(result.toString());
    } catch (error) {
      setValue("Error");
    }
  };
  
  const handleDelete = () => {
    setValue(value.slice(0, -1));
  };

  return (
    <>
      <h1>Calculator App</h1>
      <div className="calculator">
        <div className="calculator-screen-container">
          <input type="text" className="calculator-screen" value={value} readOnly />
          <button className="history-btn" onClick={() => alert("History feature not implemented yet")}>
              🕘
          </button>
          <button className="delete-btn" onClick={handleDelete}>
              ⌫
          </button>
        </div>
        <div className="calculator-keys">
          <button type="button" className="operator" value="all-clear" onClick={handleClear}>
            AC
          </button>
          <button type="button" className="operator" value="()" onClick={handleButtonClick}>
            ()
          </button>
          <button type="button" className="operator" value="%" onClick={handleButtonClick}>
            %
          </button>
          <button type="button" className="operator" value="/" onClick={handleButtonClick}>
            &divide;
          </button>
          <button type="button" value="7" onClick={handleButtonClick}>
            7
          </button>
          <button type="button" value="8" onClick={handleButtonClick}>
            8
          </button>
          <button type="button" value="9" onClick={handleButtonClick}>
            9
          </button>
          <button type="button" className="operator" value="*" onClick={handleButtonClick}>
            &times;
          </button>
          <button type="button" value="4" onClick={handleButtonClick}>
            4
          </button>
          <button type="button" value="5" onClick={handleButtonClick}>
            5
          </button>
          <button type="button" value="6" onClick={handleButtonClick}>
            6
          </button>
          <button type="button" className="operator" value="-" onClick={handleButtonClick}>
            -
          </button>
          <button type="button" value="1" onClick={handleButtonClick}>
            1
          </button>
          <button type="button" value="2" onClick={handleButtonClick}>
            2
          </button>
          <button type="button" value="3" onClick={handleButtonClick}>
            3
          </button>
          <button type="button" className="operator" value="+" onClick={handleButtonClick}>
            +
          </button>
          <button type="button" className="operator" value="+/-" onClick={handleButtonClick}>
            +/-
          </button>
          <button type="button" value="0" onClick={handleButtonClick}>
            0
          </button>
          <button type="button" className="decimal" value="." onClick={handleButtonClick}>
            .
          </button>
          <button type="button" className="operator" value="=" onClick={handleEquals}>
            =
          </button>
          
        </div>
      </div>
  </>
  )
}

export default App;
