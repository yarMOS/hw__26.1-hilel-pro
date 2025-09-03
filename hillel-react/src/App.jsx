import { useState } from "react";

function App() {
  const emojis = ["😃", "😊", "😎", "🤩", "😍"];
  const [votes, setVotes] = useState([0, 0, 0, 0, 0]);
  const [showResults, setShowResults] = useState(false);

  function addVote(index) {
    const newVotes = [...votes];
    newVotes[index]++;
    setVotes(newVotes);
  }

  const maxVotes = Math.max(...votes);
  const winnerIndex = votes.indexOf(maxVotes);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1 style={{ fontSize: "28px" }}>Голосування за найкращий смайлик</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "30px", margin: "20px 0" }}>
        {emojis.map((emoji, index) => (
          <div key={index}>
            <button
              style={{ fontSize: "40px", cursor: "pointer" }}
              onClick={() => addVote(index)}>
              {emoji}
            </button>
            <p>{votes[index]}</p>
          </div>
        ))}
      </div>

      <button
        style={{
          backgroundColor: "green",
          color: "white",
          fontSize: "16px",
          padding: "10px 20px",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
        }}
        onClick={() => setShowResults(true)}
      >
        Show Results
      </button>

      {showResults && (
        <div style={{ marginTop: "20px" }}>
          <h2>Результати голосування:</h2>
          <p>
            Переможець: <span style={{ fontSize: "30px" }}>{emojis[winnerIndex]}</span>
          </p>
          <p>Кількість голосів: {maxVotes}</p>
        </div>
      )}
    </div>
  );
}

export default App;
