import { useState } from "react";

export default function Sidebar({
  books,
  createBook,
  createDoc,
  setActiveBookId,
  setActiveDocId,
}) {
  const [name, setName] = useState("");

  return (
    <div className="sidebar">
      <h2>Nouvelle Encre</h2>

      <input
        placeholder="New book..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button
        onClick={() => {
          createBook(name);
          setName("");
        }}
      >
        Create Book
      </button>

      {books.map((book) => (
        <div key={book.id} className="book">

          <h3
            onClick={() => setActiveBookId(book.id)}
            style={{ cursor: "pointer" }}
          >
            📚 {book.name}
          </h3>

          <button onClick={() => createDoc(book.id)}>
            + New Page
          </button>

          {book.docs.map((doc) => (
            <p
              key={doc.id}
              onClick={() => {
                setActiveBookId(book.id);
                setActiveDocId(doc.id);
              }}
              style={{ cursor: "pointer", opacity: 0.8 }}
            >
              📄 {doc.title}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
