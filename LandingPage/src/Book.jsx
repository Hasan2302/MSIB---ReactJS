import React, { useState } from 'react';
import booksData from './Utils/books';

function Book() {
    const [books, setBooks] = useState(booksData);
    const [showModal, setShowModal] = useState(false);
    const [newBook, setNewBook] = useState({
      title: '',
      author: '',
      year: '',
      description: '',
      image: '',
    });

    const handleInputChange = (e) => {
      const { name, value } = e.target;
      setNewBook({ ...newBook, [name]: value });
    };

    const addBook = () => {
      const bookToAdd = {
        id: books.length + 1,
        ...newBook,
      };
      setBooks([...books, bookToAdd]);
      setShowModal(false);
      setNewBook({ title: '', author: '', year: '', description: '', image: '' });
    };
    return (
        <div style={{ backgroundColor: "#f9f9f9", padding: "20px" }}>
        <div className="container">
            <h1 className="text-center mb-4">Book List</h1>
            <button className="btn btn-primary mb-4" onClick={() => setShowModal(true)}>
                Add New Book
            </button>
            <div className="row g-4">
            {books.map((book) => (
                <div className="col-md-4" key={book.id}>
                <div className="card shadow-sm">
                    <img src={book.image} className="card-img-top" alt={book.title} />
                    <div className="card-body">
                    <h5 className="card-title">{book.title}</h5>
                    <p className="card-text">{book.description}</p>
                    <p className="card-text">
                        <small className="text-muted">By {book.author} ({book.year})</small>
                    </p>
                    <button className="btn btn-primary btn-sm rounded-pill">View Details</button>
                    </div>
                </div>
                </div>
            ))}
            </div>
        </div>

        {showModal && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add New Book</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form>
                  <div className="mb-3">
                    <label className="form-label">Title</label>
                    <input
                      type="text"
                      className="form-control"
                      name="title"
                      value={newBook.title}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Author</label>
                    <input
                      type="text"
                      className="form-control"
                      name="author"
                      value={newBook.author}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Year</label>
                    <input
                      type="number"
                      className="form-control"
                      name="year"
                      value={newBook.year}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      name="description"
                      value={newBook.description}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Image URL</label>
                    <input
                      type="text"
                      className="form-control"
                      name="image"
                      value={newBook.image}
                      onChange={handleInputChange}
                    />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={addBook}>
                  Add Book
                </button>
              </div>
            </div>
          </div>
        </div>
        )}
        </div>
    );
}

export default Book;