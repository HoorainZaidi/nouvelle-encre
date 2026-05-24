import { useState } from "react";

export default function IdeaVault() {
  const [ideas, setIdeas] = useState(
    JSON.parse(localStorage.getItem("ne-ideas") || "[]")
  );
  const [text, setText] = useState("");

  const addIdea = () => {
    const updated = [...ideas, text];
    setIdeas(updated);
    localStorage.setItem("ne-ideas", JSON.stringify(updated));
    setText("");
  };

  return (
    <div className="ideas">
      <h2>Idea Vault</h2>

      <textarea
        placeholder="Capture a story seed..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addIdea}>Save Idea</button>

      {ideas.map((i, idx) => (
        <p key={idx}>• {i}</p>
      ))}
    </div>
  );
}
