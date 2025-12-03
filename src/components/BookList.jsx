import React from "react";
import { NavLink } from "react-router-dom";

const BookList = ({ books, onDelete }) => {
  return (
    <div className="container my-5">
      <div className="row">
        {books.length > 0 ? (
          books.map((book) => (
            <div key={book._id} className="col-md-4 mb-4">
              <div
                className="card h-100 shadow-lg border-0"
                style={{
                  borderRadius: "16px",
                  background: "linear-gradient(145deg, #ffffff, #f0f4ff)",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  fontFamily: "'Poppins', sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 20px rgba(0, 0, 0, 0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(0, 0, 0, 0.1)";
                }}
              >
                <div className="card-body">
                  <h5 className="card-title text-primary fw-bold">
                    {book.title}
                  </h5>
                  <p className="card-text text-secondary mb-3">
                    <strong>Author:</strong> {book.author || "N/A"} <br />
                    <strong>Year:</strong> {book.year || "N/A"} <br />
                    <strong>Genre:</strong> {book.genre || "N/A"}
                  </p>

                  <div className="d-flex justify-content-between">
                    <NavLink
                      to={`/edit/${book._id}`}
                      className="btn btn-sm text-light fw-semibold"
                      style={{
                        background: "linear-gradient(90deg, #6a11cb, #2575fc)",
                        border: "none",
                        width: "48%",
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
                      ✏️ Edit
                    </NavLink>

                    <button
                      onClick={() => onDelete(book._id)}
                      className="btn btn-sm text-light fw-semibold"
                      style={{
                        background: "linear-gradient(90deg, #ff416c, #ff4b2b)",
                        border: "none",
                        width: "48%",
                        transition: "all 0.3s ease",
                      }}
                      onMouseOver={(e) =>
                        (e.target.style.background =
                          "linear-gradient(90deg, #ff4b2b, #ff416c)")
                      }
                      onMouseOut={(e) =>
                        (e.target.style.background =
                          "linear-gradient(90deg, #ff416c, #ff4b2b)")
                      }
                    >
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center mt-5">
            <p className="text-muted fs-5">No books available.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookList;
