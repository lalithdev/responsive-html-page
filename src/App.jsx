import "./styles.css"; // Import the external CSS file 

export default function App() {
  return (
    <>
      <header>
        <h1>My Responsive Page</h1>
      </header>

      <nav>
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Contact</a>
      </nav>

      <main>
        <article>
          <h2>Card 1</h2>
          <p>This is  First content for the first card.</p>
        </article>
        <article>
          <h2>Card 2</h2>
          <p> Welcome content for the second card.</p>
        </article>
        <article>
          <h2>Card 3</h2>
          <p> Hello content for the third card.</p>
        </article>
      </main>

      <footer>
        <p>&copy; 2025 My Responsive Site</p>
      </footer>
    </>
  );
}
