import React from 'react';

function Home() {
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
            <ul className="nav nav-tabs mb-3">
              <li className="nav-item"><a className="nav-link active" href="#">All Genres</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Classics</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Mystery</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Sci-Fi</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Romance</a></li>
              <li className="nav-item"><a className="nav-link" href="#">History</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Children</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Fantasy</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Non-Fiction</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Self-Help</a></li>
            </ul>
            <div className="row g-4">
              <div className="col-md-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <img src="https://via.placeholder.com/50" alt="Icon" />
                    <h5>Full Classic Collection</h5>
                    <p>Includes 12 books</p>
                    <p className="fw-bold">$43.00 $30.00</p>
                    <button className="btn btn-success btn-sm rounded-pill">Add</button>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <img src="https://via.placeholder.com/50" alt="Icon" />
                    <h5>Comprehensive Mystery Set</h5>
                    <p>Includes 11 books with adventure</p>
                    <p className="fw-bold">$24.00</p>
                    <button className="btn btn-success btn-sm rounded-pill">Add</button>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <img src="https://via.placeholder.com/50" alt="Icon" />
                    <h5>Children's Reading Package</h5>
                    <p>Includes 32 books</p>
                    <p className="fw-bold">$30.00 $22.00</p>
                    <button className="btn btn-success btn-sm rounded-pill">Add</button>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <img src="https://via.placeholder.com/50" alt="Icon" />
                    <h5>Sci-Fi Adventure Set</h5>
                    <p>Includes 07 books</p>
                    <p className="fw-bold">$36.00</p>
                    <button className="btn btn-success btn-sm rounded-pill">Add</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
  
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