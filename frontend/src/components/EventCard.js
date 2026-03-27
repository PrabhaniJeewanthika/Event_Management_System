import React from 'react';
import { Link } from 'react-router-dom';

function EventCard({ event, handleDelete }) {
  return (
    <div className="col-md-4 mb-3">
      <div className="card">
        <img src={event.image} className="card-img-top" alt={event.title} />
        <div className="card-body">
          <h5 className="card-title">{event.title}</h5>
          <p>{new Date(event.date).toLocaleDateString()}</p>
          <p>{event.location}</p>
          <Link to={`/edit/${event._id}`} className="btn btn-warning me-2">Edit</Link>
          <button className="btn btn-danger" onClick={() => handleDelete(event._id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}

export default EventCard;