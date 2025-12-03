import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import BookList from "../components/BookList"; 
import { toast, ToastContainer } from "react-toastify"

const Home = () => {
  const [books, setBooks] = useState([]);

  // Fetch books from backend
  useEffect(() => {
    fetch("http://localhost:8000/api/books")
      .then((res) => res.json())
      .then((data) => {
        if(data.success){
          setBooks(data.records)
        }
        })
      .catch((err) => {
        console.error("Error fetching books:", err);
        toast.error("Failed to fetch books 😢")
  })
  }, []);

  // Delete book
  const handleDelete = async (id) => {
     if (window.confirm("Are you sure you want to delete this book?"))
   try {
    const res = await fetch(`http://localhost:8000/api/books/${id}`, { method: "DELETE" });
     const data = await res.json()
     if(data.success){
     setBooks(books.filter((book) => book._id !== id));
     toast.success(data.message);
     } else{
       toast.error(data.message || "Delete failed ❌")
     }
    } catch (error) {
      console.error("Error deleting book:", error);
    }
   };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>📚 Book List</h2>
        <Link to="/add" className="btn btn-primary">
          ➕ Add New Book
        </Link>
      </div>

      {/* BookList Component */}
      <BookList books={books} onDelete={handleDelete} />
       <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default Home;
