import React from "react";
import { useParams, Link } from "react-router-dom";
import books from "../data/books";

export default function BookDetail() {
  const { id } = useParams();

  const book = books.find((b) => b.id === parseInt(id));

  if (!book) return <p>Book not found</p>;

  return (
    <div className="container">
      <h1>{book.title}</h1>
      <h3>{book.author}</h3>
      <p>{book.description}</p>

      <Link to="/" className="btn">
        ← Back
      </Link>
    </div>
  );
}