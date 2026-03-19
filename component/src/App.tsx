import { useState, useEffect } from 'react'
import './App.css'


function App() {
  const [value, setValue] = useState("#");
  const [result, setResult] = useState("");

  function hexToRgb(hex: string) { // преобразование HEX в RGB (шестнадцатеричная система) 
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    return `rgb(${r}, ${g}, ${b})`;
  }

  function isHexValid(hex: string) {
    return /^#([0-9A-Fa-f]{6})$/.test(hex);
  }

  useEffect(() => {
    if (isHexValid(value)) {
      document.body.style.backgroundColor = value;
    } else {
      document.body.style.backgroundColor = "rgba(229, 17, 17, 0.9)";
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (!val.startsWith("#")) {
      val = "#" + val;
    }
    setValue(val);

    if (isHexValid(val)) {
      setResult(hexToRgb(val));
    } else {
      setResult("Ошибка!");
    }
  };

  return (
      <form>
        <div className="container">
          <input className="input-field"
            value={value}
            onChange={handleChange}
            id="field"
            required
          />
          <div className={`result ${result === "Ошибка!" ? "error" : ""}`}>
            {result || "Введите HEX цвет ↑"}
          </div>
        </div>
      </form>
  )
}  


export default App;
