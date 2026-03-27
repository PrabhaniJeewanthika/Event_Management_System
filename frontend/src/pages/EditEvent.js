// frontend/src/pages/EditEvent.js
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function EditEvent() {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/events')
      .then(res => {
        const event = res.data.find(ev => ev.id === parseInt(id));
        if (event) {
          setTitle(event.title);
          setDate(event.date);
          setLocation(event.location);
        }
      });
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/api/events/${id}`, { title, date, location })
      .then(res => navigate('/'))
      .catch(err => console.log(err));
  };

  return (
    <div className="container mt-4">
      <h2>Edit Event</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Title</label>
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
        <button className="btn btn-success">Update Event</button>
      </form>
    </div>
  );
}

export default EditEvent;