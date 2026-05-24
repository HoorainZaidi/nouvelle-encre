import { useMemo, useState } from "react";
import "./styles.css";

const quotes = [
  { text: "I think, therefore I am.", author: "René Descartes", source: "Discourse on the Method", type: "Philosophy" },
  { text: "To thine own self be true.", author: "William Shakespeare", source: "Hamlet", type: "Play" },
  { text: "We are such stuff as dreams are made on.", author: "William Shakespeare", source: "The Tempest", type: "Play" },
  { text: "The unexamined life is not worth living.", author: "Socrates", source: "Apology", type: "Philosophy" },
];

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [account, setAccount] = useState({
    username: "",
    email: "",
    password: "",
    birthday: "",
    role: "",
    bio: "",
    profilePhoto: "",
  });

  const update = (key, value) => setAccount({ ...account, [key]: value });

  const passwordValid =
    /[A-Z]/.test(account.password) &&
    /[0-9]/.test(account.password) &&
    /[^A-Za-z0-9]/.test(account.password);

  const goBack = () => {
    const order = ["welcome", "account", "birthday", "role", "profile", "final", "hub"];
    const index = order.indexOf(screen);
    if (index > 0) setScreen(order[index - 1]);
  };

  const isGuest = !account.username;

  return (
    <div className="shell">
      {screen !== "welcome" && screen !== "hub" && screen !== "workspace" && screen !== "help" && (
        <button className="back-arrow" onClick={goBack}>←</button>
      )}

      {screen === "welcome" && (
        <section className="welcome">
          <div className="art-panel" />
          <div className="panel">
            <p className="eyebrow">WELCOME TO</p>
            <h1>Nouvelle <span>Encre</span></h1>
            <p className="subtitle">A sanctuary for poets, dreamers, and storytellers.</p>
            <button onClick={() => setScreen("account")}>CREATE ACCOUNT</button>
            <button className="ghost" onClick={() => setScreen("hub")}>CONTINUE AS GUEST</button>
          </div>
        </section>
      )}

      {screen === "account" && (
        <section className="panel page">
          <p className="eyebrow">BEFORE WE GET STARTED..</p>
          <h2>USERNAME..</h2>
          <input placeholder="Username" value={account.username} onChange={(e) => update("username", e.target.value)} />
          <input placeholder="Email" value={account.email} onChange={(e) => update("email", e.target.value)} />
          <input placeholder="Password" type="password" value={account.password} onChange={(e) => update("password", e.target.value)} />
          <p className={passwordValid ? "valid" : "muted"}>Password needs one capital letter, one number, and one special character.</p>
          <button disabled={!account.username || !account.email || !passwordValid} onClick={() => setScreen("birthday")}>CONTINUE</button>
        </section>
      )}

      {screen === "birthday" && (
        <section className="panel page">
          <p className="eyebrow">A LITTLE ABOUT YOU..</p>
          <h2>WHEN DID YOUR STORY BEGIN?</h2>
          <input type="date" value={account.birthday} onChange={(e) => update("birthday", e.target.value)} />
          <button disabled={!account.birthday} onClick={() => setScreen("role")}>CONTINUE</button>
        </section>
      )}

      {screen === "role" && (
        <section className="panel page wide">
          <p className="eyebrow">WHAT BRINGS YOU HERE?</p>
          <h2>CHOOSE YOUR ROLE</h2>
          <div className="role-grid">
            {["Poet", "Student", "Teacher", "Someone interested in writing", "University Student"].map((role) => (
              <button key={role} className={account.role === role ? "role selected" : "role"} onClick={() => update("role", role)}>
                {role}
              </button>
            ))}
          </div>
          <button disabled={!account.role} onClick={() => setScreen("profile")}>CONTINUE</button>
        </section>
      )}

      {screen === "profile" && (
        <section className="panel page">
          <p className="eyebrow">LET US KNOW YOU BETTER..</p>
          <h2>MY PROFILE</h2>

          <label className="photo-upload">
            {account.profilePhoto ? <img src={account.profilePhoto} alt="Profile" /> : <span>Upload profile photo</span>}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                const reader = new FileReader();
                reader.onload = () => update("profilePhoto", reader.result);
                reader.readAsDataURL(file);
              }}
            />
          </label>

          <textarea placeholder="Short bio for other users to see..." value={account.bio} onChange={(e) => update("bio", e.target.value)} />
          <button onClick={() => setScreen("final")}>CONTINUE</button>
          <p className="skip" onClick={() => setScreen("final")}>SKIP FOR NOW</p>
        </section>
      )}

      {screen === "final" && (
        <section className="panel page">
          <p className="eyebrow">YOUR SANCTUARY AWAITS..</p>
          <h2>ENTER NOUVELLE ENCRE</h2>
          <button onClick={() => setScreen("hub")}>ENTER</button>
        </section>
      )}

      {screen === "hub" && <MainHub account={account} setScreen={setScreen} isGuest={isGuest} />}
      {screen === "workspace" && <Workspace setScreen={setScreen} />}
      {screen === "help" && <HelpDesk setScreen={setScreen} />}
    </div>
  );
}

function GuestSignupButton({ setScreen }) {
  return (
    <button className="guest-signup" onClick={() => setScreen("account")}>
      Sign up now and become a writer!
    </button>
  );
}

function MainHub({ account, setScreen, isGuest }) {
  const quote = useMemo(() => quotes[Math.floor(Math.random() * quotes.length)], []);

  return (
    <main className="hub">
      {isGuest && <GuestSignupButton setScreen={setScreen} />}

      <section className="hub-header">
        <div>
          <p className="eyebrow">MAIN HUB</p>
          <h1>Welcome back, <span>{account.username || "writer"}</span></h1>
        </div>

        <div className="profile-card">
          <div className="avatar">{account.profilePhoto ? <img src={account.profilePhoto} alt="Profile" /> : "✒"}</div>
          <h3>{account.username || "Guest Writer"}</h3>
          <p>{account.role || "Dreamer"}</p>
        </div>
      </section>

      <section className="quote-card">
        <p>“{quote.text}”</p>
        <h4>{quote.author}</h4>
        <span>{quote.source} · {quote.type}</span>
      </section>

      <section className="hub-grid">
        <div className="hub-card large">
          <h2>My Desk</h2>
          <p className="muted">Create books, chapters, pages, notes, and ideas inside your private writing workspace.</p>
          <button onClick={() => setScreen("workspace")}>OPEN MY DESK</button>
        </div>

        <div className="hub-card">
          <h2>Help Desk</h2>
          <p className="muted">Ask questions about Nouvelle Encre. Official answers will be manually added later.</p>
          <button onClick={() => setScreen("help")}>OPEN HELP DESK</button>
        </div>

        <div className="hub-card">
          <h2>Community</h2>
          <p className="muted">Online reviews, suggestions, direct messages, and moderators will come after Firebase.</p>
          <button disabled>COMING SOON</button>
        </div>

        <div className="hub-card">
          <h2>My Profile</h2>
          <div className="profile-big">{account.profilePhoto ? <img src={account.profilePhoto} alt="Profile" /> : "✒"}</div>
          <h3>{account.username || "Guest Writer"}</h3>
          <p>{account.role || "No title yet"}</p>
          <p className="muted">{account.bio || "No bio yet."}</p>
        </div>
      </section>
    </main>
  );
}

function Workspace({ setScreen }) {
  const [books, setBooks] = useState([]);
  const [bookName, setBookName] = useState("");
  const [activeBookId, setActiveBookId] = useState(null);
  const [activeChapterId, setActiveChapterId] = useState(null);
  const [idea, setIdea] = useState("");

  const createBook = () => {
    if (!bookName.trim()) return;
    const newBook = { id: Date.now(), title: bookName, chapters: [], pages: [], ideas: [] };
    setBooks([...books, newBook]);
    setActiveBookId(newBook.id);
    setBookName("");
  };

  const addChapter = (bookId) => {
    const newChapter = { id: Date.now(), title: "Untitled Chapter", content: "" };
    setBooks(books.map((book) => book.id === bookId ? { ...book, chapters: [...book.chapters, newChapter] } : book));
    setActiveBookId(bookId);
    setActiveChapterId(newChapter.id);
  };

  const addPage = (bookId) => {
    const newPage = { id: Date.now(), title: "New Notes Page", content: "" };
    setBooks(books.map((book) => book.id === bookId ? { ...book, pages: [...book.pages, newPage] } : book));
  };

  const saveIdea = () => {
    if (!idea.trim() || !activeBookId) return;
    setBooks(books.map((book) => book.id === activeBookId ? { ...book, ideas: [...book.ideas, idea] } : book));
    setIdea("");
  };

  const updateChapter = (value) => {
    setBooks(books.map((book) =>
      book.id === activeBookId
        ? { ...book, chapters: book.chapters.map((ch) => ch.id === activeChapterId ? { ...ch, content: value } : ch) }
        : book
    ));
  };

  const updateChapterTitle = (bookId, chapterId, value) => {
    setBooks(books.map((book) =>
      book.id === bookId
        ? { ...book, chapters: book.chapters.map((ch) => ch.id === chapterId ? { ...ch, title: value } : ch) }
        : book
    ));
  };

  const activeBook = books.find((book) => book.id === activeBookId);
  const activeChapter = activeBook?.chapters.find((ch) => ch.id === activeChapterId);

  return (
    <main className="workspace">
      <button className="back-arrow" onClick={() => setScreen("hub")}>←</button>

      <aside className="workspace-left">
        <h2>My Desk</h2>
        <input placeholder="New book name..." value={bookName} onChange={(e) => setBookName(e.target.value)} />
        <button onClick={createBook}>NEW BOOK</button>

        {books.map((book) => (
          <div className="desk-book" key={book.id}>
            <h3 onClick={() => setActiveBookId(book.id)}>📚 {book.title}</h3>
            <button onClick={() => addChapter(book.id)}>+ Chapter</button>
            <button onClick={() => addPage(book.id)}>+ Page</button>

            {book.chapters.map((chapter) => (
              <input
                key={chapter.id}
                className="chapter-name"
                value={chapter.title}
                onClick={() => {
                  setActiveBookId(book.id);
                  setActiveChapterId(chapter.id);
                }}
                onChange={(e) => updateChapterTitle(book.id, chapter.id, e.target.value)}
              />
            ))}
          </div>
        ))}
      </aside>

      <section className="workspace-center">
        {!activeBook ? (
          <div className="empty-state">
            <h1>Select or create a book.</h1>
            <p>Your page is waiting.</p>
          </div>
        ) : !activeChapter ? (
          <div className="book-cover-view">
            <h1>{activeBook.title}</h1>
            <div className="cover-box">Book Cover</div>
            <p>Select or create a chapter.</p>
          </div>
        ) : (
          <div className="paper">
            <h2>{activeChapter.title}</h2>
            <textarea value={activeChapter.content} onChange={(e) => updateChapter(e.target.value)} placeholder="Begin here..." />
          </div>
        )}
      </section>

      <aside className="workspace-right">
        <h2>Idea Vault</h2>
        <textarea placeholder="A note, a line, a dream..." value={idea} onChange={(e) => setIdea(e.target.value)} />
        <button onClick={saveIdea}>SAVE IDEA</button>

        {activeBook?.ideas.map((savedIdea, index) => (
          <p className="note" key={index}>❧ {savedIdea}</p>
        ))}

        <h2>Pages</h2>
        {activeBook?.pages.map((page) => (
          <p className="pill" key={page.id}>📄 {page.title}</p>
        ))}
      </aside>
    </main>
  );
}

function HelpDesk({ setScreen }) {
  const [question, setQuestion] = useState("");
  const [questions, setQuestions] = useState([]);

  const submitQuestion = () => {
    if (!question.trim()) return;
    setQuestions([...questions, { id: Date.now(), text: question, answer: "" }]);
    setQuestion("");
  };

  return (
    <main className="hub">
      <button className="back-arrow" onClick={() => setScreen("hub")}>←</button>

      <section className="quote-card">
        <p className="eyebrow">HELP DESK</p>
        <h1>Ask Nouvelle Encre</h1>
        <p className="muted">Questions can be submitted here. Owner answers and moderator tools will be added securely after Firebase.</p>
      </section>

      <section className="hub-grid">
        <div className="hub-card large">
          <h2>Ask a Question</h2>
          <textarea placeholder="What do you need help with?" value={question} onChange={(e) => setQuestion(e.target.value)} />
          <button onClick={submitQuestion}>SUBMIT QUESTION</button>

          {questions.map((q) => (
            <div className="review" key={q.id}>
              <h4>{q.text}</h4>
              <p className="muted">Waiting for official answer.</p>
            </div>
          ))}
        </div>

        <div className="hub-card">
          <h2>Official Answers</h2>
          <p className="muted">For launch, you can manually update this section in code. Later, Firebase will allow owner-only answering.</p>
        </div>

        <div className="hub-card">
          <h2>Moderators</h2>
          <p className="muted">Moderator roles will be added later with secure permissions.</p>
          <button disabled>MODERATOR TOOLS COMING SOON</button>
        </div>
      </section>
    </main>
  );
}
