
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/api/workshops";

function App() {
  const [workshops, setWorkshops] = useState([]);
  const [workshopName, setWorkshopName] = useState("");
  const [trainerName, setTrainerName] = useState("");
  const [date, setDate] = useState("");
  const [availableSeats, setAvailableSeats] = useState("");
  const [studentName, setStudentName] = useState("");
  const [rollNumber, setRollNumber] = useState("");

  const loadWorkshops = async () => {
    try {
      const res = await axios.get(API);
      setWorkshops(res.data);
    } catch (err) {
      alert("Cannot load workshops. Check backend and MongoDB.");
    }
  };

  useEffect(() => {
    loadWorkshops();
  }, []);

  const addWorkshop = async (e) => {
    e.preventDefault();

    try {
      await axios.post(API, {
        workshopName,
        trainerName,
        date,
        availableSeats: Number(availableSeats)
      });

      alert("Workshop Added Successfully!");
      setWorkshopName("");
      setTrainerName("");
      setDate("");
      setAvailableSeats("");
      loadWorkshops();
    } catch (err) {
      alert(err.response?.data?.message || "Error adding workshop");
    }
  };

  const registerStudent = async (id) => {
    if (!studentName.trim() || !rollNumber.trim()) {
      alert("Please enter name and roll number");
      return;
    }

    try {
      const res = await axios.post(`${API}/${id}/register`, {
        studentName,
        rollNumber
      });

      alert(res.data.message);
      setStudentName("");
      setRollNumber("");
      loadWorkshops();
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  const deleteWorkshop = async (id) => {
    if (!window.confirm("Delete this workshop?")) return;

    try {
      await axios.delete(`${API}/${id}`);
      alert("Workshop Deleted!");
      loadWorkshops();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="container">
      <h1>Student Skill & Workshop Registration</h1>

      <div className="form-box">
        <h2>Add New Workshop</h2>

        <form onSubmit={addWorkshop}>
          <input placeholder="Workshop Name"
            value={workshopName}
            onChange={e => setWorkshopName(e.target.value)}
            required />

          <input placeholder="Trainer Name"
            value={trainerName}
            onChange={e => setTrainerName(e.target.value)}
            required />

          <input type="date" value={date}
            onChange={e => setDate(e.target.value)}
            required />

          <input type="number" min="0" placeholder="Available Seats"
            value={availableSeats}
            onChange={e => setAvailableSeats(e.target.value)}
            required />

          <button type="submit">Add Workshop</button>
        </form>
      </div>

      <h2>Available Workshops</h2>

      <div className="workshops">
        {workshops.map(w => (
          <div className="card" key={w._id}>
            <h3>{w.workshopName}</h3>
            <p>Trainer: {w.trainerName}</p>
            <p>Date: {w.date}</p>
            <p>Available Seats: {w.availableSeats}</p>

            <h4>Student Registration</h4>

            <input placeholder="Student Name"
              value={studentName}
              onChange={e => setStudentName(e.target.value)} />

            <input placeholder="Roll Number"
              value={rollNumber}
              onChange={e => setRollNumber(e.target.value)} />

            <button onClick={() => registerStudent(w._id)}>
              Register
            </button>

            <h4>Registered Students</h4>

            {w.students?.length > 0 ? (
              w.students.map((s, i) => (
                <p key={i}>{s.studentName} - {s.rollNumber}</p>
              ))
            ) : (
              <p>No students registered</p>
            )}

            <button className="delete"
              onClick={() => deleteWorkshop(w._id)}>
              Delete Workshop
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
