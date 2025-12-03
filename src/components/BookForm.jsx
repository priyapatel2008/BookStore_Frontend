import React, { useState, useEffect } from "react";

const BookForm = ({ initialData = {}, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    year: "",
    genre: "",
  });

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData({
        title: initialData.title || "",
        author: initialData.author || "",
        year: initialData.year || "",
        genre: initialData.genre || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="container my-5 d-flex justify-content-center">
      <div
        className="card shadow-lg"
        style={{
          width: "100%",
          maxWidth: "500px",
          borderRadius: "16px",
          background: "linear-gradient(145deg, #ffffff, #f0f4ff)",
          fontFamily: "'Poppins', sans-serif",
        }}
      >
        <div className="card-body">
          <h4 className="text-center mb-4 text-primary fw-bold">
            {initialData.title ? "Edit Book" : "Add New Book"}
          </h4>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control custom-input"
                placeholder="Enter book title"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Author</label>
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className="form-control custom-input"
                placeholder="Enter author name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Year</label>
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="form-control custom-input"
                placeholder="Enter published year"
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Genre</label>
              <input
                type="text"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                className="form-control custom-input"
                placeholder="Enter genre"
              />
            </div>

            <button
              type="submit"
              className="btn w-100 fw-semibold text-light"
              style={{
                background: "linear-gradient(90deg, #6a11cb, #2575fc)",
                border: "none",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) =>
                (e.target.style.background =
                  "linear-gradient(90deg, #2575fc, #6a11cb)")
              }
              onMouseOut={(e) =>
                (e.target.style.background =
                  "linear-gradient(90deg, #6a11cb, #2575fc)")
              }
            >
              💾 Save Book
            </button>
          </form>

          {/* Input focus styling */}
          <style>{`
            .custom-input:focus {
              border-color: #6a11cb !important;
              box-shadow: 0 0 6px rgba(106,17,203,0.4) !important;
            }
          `}</style>
        </div>
      </div>
    </div>
  );
};

export default BookForm;
