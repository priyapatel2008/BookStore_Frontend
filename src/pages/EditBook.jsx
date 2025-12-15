import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import { toast, ToastContainer } from "react-toastify";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);


   let API_URL = import.meta.env.VITE_API_URL;
useEffect(() => {
  fetch(`${API_URL}/books/${id}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) setBook(data.book) 
      else console.error(data.message)
    })
    .catch(err => console.error(err));
  }, [id]);

  const handleUpdateBook = async (updatedBook) => {
    try {
      const res = await fetch(`${API_URL}/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedBook),
      });
      const data = await res.json();
      if (data.success) {
      toast.success(data.message);
      navigate("/");
    } else {
      toast.error(data.message || "Update failed ❌");
    }
    } catch (error) {
      console.error("Failed to update book:", error);
    }
  };



  if (!book) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2 className="mb-4">✏️ Edit Book</h2>
      <BookForm initialData={book} onSubmit={handleUpdateBook} />
      <ToastContainer position="top-right" autoClose={2000} />
      
    </div>
  );
};

export default EditBook;
