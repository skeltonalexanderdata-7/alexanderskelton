
import "./App.css";

const books = [
  {
    title: "Between the Seasons",
    subtitle: "A Journey Through the Seasons of Ecclesiastes 3",
    description:
      "An exploration of the seasons of life through the wisdom found in Ecclesiastes.",
    className: "season-cover",
    status: "Published"
  },
  {
    title: "The Mitzvot and the Messiah",
    subtitle: "Volume 1",
    description:
      "A study of the commandments, their Jewish understanding, and their fulfillment in the Messiah.",
    className: "mitzvot-cover",
    status: "Book series"
  }
];

function App() {
  return (
    <div className="website">
      <header className="header">
        <a href="#home" className="logo">
          ALEXANDER SKELTON
          <span>AUTHOR</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#books">Books</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">AUTHOR • CHRISTIAN WRITING</p>
            <h1>Exploring the Word.<br />
              Understanding the Message.</h1>
            <div className="gold-line" />
            <p className="hero-description">
              Welcome to the official website of Alexander Skelton.
              Discover books exploring Scripture, faith, and the
              deeper meaning of God's Word.
            </p>
            <a href="#books" className="gold-button">
              EXPLORE THE BOOKS
            </a>
          </div>
        </section>

        <section className="books section" id="books">
          <div className="section-heading">
            <p className="eyebrow">THE LIBRARY</p>
            <h2>Featured Books</h2>
            <div className="gold-line" />
            <p>Explore the books and studies by Alexander Skelton.</p>
          </div>

          <div className="book-grid">
            {books.map((book) => (
              <article className="book-card" key={book.title}>
                <div className={`book-cover ${book.className}`}>
                  <div className="cover-inner">
                    <span className="cover-author">
                      ALEXANDER SKELTON
                    </span>
                    <h3>{book.title}</h3>
                    <p>{book.subtitle}</p>
                    <span className="cover-bottom">
                      {book.status}
                    </span>
                  </div>
                </div>

                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p>{book.description}</p>
                  <span className="book-status">{book.status}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-content">
            <p className="eyebrow">ABOUT THE AUTHOR</p>
            <h2>Alexander Skelton</h2>
            <div className="gold-line" />
            <p>
              Welcome. I am Alexander Skelton, a Christian author
              with a passion for exploring Scripture and writing
              about the meaning and message found in God's Word.
            </p>
            <p>
              Through my books, I invite readers to study,
              reflect, and grow in their understanding of Scripture.
            </p>
          </div>
        </section>

        <section className="contact section" id="contact">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Contact the Author</h2>
          <div className="gold-line" />
          <p>For questions about books, writing, or inquiries:</p>
          <a href="mailto:YOUR-EMAIL@example.com" className="gold-button">
            CONTACT
          </a>
        </section>
      </main>

      <footer className="footer">
        <div className="logo">
          ALEXANDER SKELTON
          <span>AUTHOR</span>
        </div>
        <p>© {new Date().getFullYear()} Alexander Skelton. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
