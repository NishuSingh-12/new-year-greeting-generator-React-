import "./App.css";
function GreetingCard({ name }) {
  return (
    <div className="greeting-card-container">
      <h1>🎉 Happy New Year 2026 🎉</h1>
      <h2>Wishing you a great year ahead, {name}!</h2>
    </div>
  );
}

export default GreetingCard;