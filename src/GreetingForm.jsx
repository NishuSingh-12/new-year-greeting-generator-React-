import { useState } from "react";
import "./App.css";
function GreetingForm({ onGenerate }) {
  const [input, setInput] = useState("");

  function handleSubmit() {
    if (!input.trim()) return;
    onGenerate(input);
  }

  return (
    <div className="greeting-form-container">
      <input
        type="text"
        placeholder="Enter your name"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleSubmit}>Generate Greeting</button>
    </div>
  );
}

export default GreetingForm;