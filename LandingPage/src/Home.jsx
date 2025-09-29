import React, { useState } from 'react';
import booksData from './Utils/books';

function Home() {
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
      <div style={{ backgroundColor: "#fff3e6" }}>
        {/* Hero Section */}
        <section className="bg-info-subtle py-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <h1 className="display-4 fw-bold">Family Reading Package Now at $199</h1>
                <ul className="list-unstyled">
                  <li>Full book collection with classics</li>
                  <li>Free home delivery</li>
                </ul>
                <button className="btn btn-dark rounded-pill">Book now</button>
              </div>
              <div className="col-lg-6 text-center">
                <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600&auto=format&fit=crop" alt="Family Reading" className="img-fluid rounded" />
              </div>
            </div>
          </div>
        </section>
  
        {/* Featured Packages */}
        <section className="py-5 bg-white">
        <div className="container">
          <h2>Featured Book Packages</h2>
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
                    <button className="btn btn-success btn-sm rounded-pill">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
  
        {/* Reviews */}
        <section className="py-5 bg-white">
          <div className="container">
            <h2>Our bookstore has earned over 5,000+ reviews on Google!</h2>
            <div className="text-start mt-3">
              <span className="text-warning">★★★★★</span> Average Google Rating is 4.6
            </div>
            <div className="row mt-4">
              <div className="col-md-6">
                <div className="card shadow-sm">
                  <div className="card-body d-flex">
                    <img src="https://via.placeholder.com/50" alt="User" className="rounded-circle me-3" />
                    <div>
                      <h6>Esther Howard</h6>
                      <p>I had a great experience at this bookstore. I was able to find my favorite books quickly, and the staff was able to recommend great reads.</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Add more reviews if needed */}
            </div>
          </div>
        </section>
  
        {/* Why Choose Us */}
        <section className="py-5 bg-white">
          <div className="container">
            <h2>Why Choose us</h2>
            <div className="row g-4 mt-3">
              <div className="col-md-3">
                <div className="card bg-success-subtle rounded">
                  <div className="card-body">
                    <img src="https://via.placeholder.com/50" alt="Shield" />
                    <h5>100% Safe & Hygienic</h5>
                    <p>Experience hassle free bookstore with contactless delivery.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card bg-pink rounded">
                  <div className="card-body">
                    <img src="https://via.placeholder.com/50" alt="Home" />
                    <h5>Home Sample Pick up</h5>
                    <p>Experience hassle free home delivery.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card bg-warning-subtle rounded">
                  <div className="card-body">
                    <img src="https://via.placeholder.com/50" alt="View" />
                    <h5>View Reports Online</h5>
                    <p>Experience hassle free book previews online.</p>
                  </div>
                </div>
              </div>
              {/* Add more if needed */}
            </div>
          </div>
        </section>
  
      </div>
    );
}

export default Home;