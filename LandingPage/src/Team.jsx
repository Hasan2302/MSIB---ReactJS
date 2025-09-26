import React from 'react';

function Team() {
    return (
      <div className="py-5 bg-light">
        <div className="container">
          <h2 className="text-center mb-4">Our Team</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card shadow-sm text-center">
                <img src="https://via.placeholder.com/300x300?text=Team1" alt="Team Member" className="card-img-top rounded" />
                <div className="card-body">
                  <h5>Alice Johnson</h5>
                  <p>CEO & Founder</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm text-center">
                <img src="https://via.placeholder.com/300x300?text=Team2" alt="Team Member" className="card-img-top rounded" />
                <div className="card-body">
                  <h5>Bob Smith</h5>
                  <p>Marketing Director</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm text-center">
                <img src="https://via.placeholder.com/300x300?text=Team3" alt="Team Member" className="card-img-top rounded" />
                <div className="card-body">
                  <h5>Carol Davis</h5>
                  <p>Head of Sales</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

export default Team;