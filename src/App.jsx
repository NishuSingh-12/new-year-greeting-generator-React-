import { useState } from "react";
import GreetingForm from "./GreetingForm";
import GreetingCard from "./GreetingCard";

function App() {
  const [name, setName] = useState("");
  const [showGreeting, setShowGreeting] = useState(false);

  function handleGenerate(userName) {
    setName(userName);
    setShowGreeting(true);
  }

  return (
    <div>
      {!showGreeting && <GreetingForm onGenerate={handleGenerate} />}
      {showGreeting && <GreetingCard name={name} />}
    </div>
  );
}

export default App;