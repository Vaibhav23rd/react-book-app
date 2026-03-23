import React from "react";
import books from "../data/books";
import BookCard from "../components/BookCard";

export default function Home() {
  return (
    <div className="container">
      <h1>📚 Book List</h1>
      <div className="grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}