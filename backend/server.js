// frontend/src/pages/Home.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EventCard from '../components/EventCard';

function Home() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/events')
      .then(res => setEvents(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="row">
      {events.map(event => <EventCard key={event.id} event={event} />)}
    </div>
  );
}

export default Home;