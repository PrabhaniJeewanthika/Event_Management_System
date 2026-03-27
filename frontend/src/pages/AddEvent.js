import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddEvent() {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // This is the code you asked about:
    axios.post('http://localhost:5000/api/events', { title, date, location })
      .then(res => {
        console.log(res.data); // logs the added event from backend
        navigate('/');         // go back to Home page after adding
      })
      .catch(err => console.log(err));
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label>Event Title</label>
        <input className="form-control" value={title} onChange={e => setTitle(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label>Date</label>
        <input type="date" className="form-control" value={date} onChange={e => setDate(e.target.value)} required />
      </div>
      <div className="mb-3">
        <label>Location</label>
        <input className="form-control" value={location} onChange={e => setLocation(e.target.value)} required />
      </div>
      <button className="btn btn-success">Add Event</button>
    </form>
  );
}

export default AddEvent;