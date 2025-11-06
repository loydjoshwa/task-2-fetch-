import { useEffect, useState } from "react";
import "./App.css"

function App() {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/quotes")
      .then((res) => res.json())
      .then((data) => {
        setQuotes(data.quotes.slice(0, 10));
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <>
      {quotes.map((quote) => (
        <h1 key={quote.id}>
          {quote.id}. {quote.quote}
        </h1>
      ))}
    </>
  );
}

export default App;