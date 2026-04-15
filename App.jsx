import { useState } from "react";
import "./App.css";

function App() {
  const [bookings, setBookings] = useState([]);
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [date, setDate] = useState("");

  // Add Booking
  const addBooking = () => {
    if (!name || !room || !date) {
      alert("Please fill all fields");
      return;
    }

    const newBooking = {
      id: Date.now(),
      name,
      room,
      date,
    };

    setBookings([...bookings, newBooking]);

    setName("");
    setRoom("");
    setDate("");
  };

  // Delete Booking
  const deleteBooking = (id) => {
    setBookings(bookings.filter((b) => b.id !== id));
  };

  return (
    <div className="container">
      <h1> Hotel Reservation System</h1>

      <div className="form">
        <input
          type="text"
          placeholder="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select value={room} onChange={(e) => setRoom(e.target.value)}>
          <option value="">Select Room</option>
          <option value="Single">Single</option>
          <option value="Double">Double</option>
          <option value="Suite">Suite</option>
        </select>

        <input
          type="date"
          value={date}
          min={new Date().toISOString().split("T")[0]} // prevent past dates
          onChange={(e) => setDate(e.target.value)}
        />

        <button onClick={addBooking}>Book Room</button>
      </div>

      <h2> Booking List</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet</p>
      ) : (
        <ul>
          {bookings.map((b) => (
            <li key={b.id}>
              <span>
                {b.name} | {b.room} Room |{" "}
                {new Date(b.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
              <button onClick={() => deleteBooking(b.id)}>❌</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;