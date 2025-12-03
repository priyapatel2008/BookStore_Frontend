import React from "react";
import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import { toast, ToastContainer } from "react-toastify";

const AddBook = () => {
  const navigate = useNavigate();

  const handleAddBook = async (bookData) => {
    try {
     const res = await fetch("http://localhost:8000/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookData),
      });
      const data = await res.json()
     if (data.success) {
      toast.success(data.message);
      navigate("/"); 
    } else {
      toast.error(data.message || "Failed to add book ❌");
    }
    } catch (error) {
      console.error("Failed to add book:", error);
    }
  };

  return (
    <div className="container">
      <h2 className="mb-4">➕ Add Book</h2>
      <BookForm onSubmit={handleAddBook} />
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default AddBook;
