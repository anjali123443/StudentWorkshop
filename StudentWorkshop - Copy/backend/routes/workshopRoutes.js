
const express = require("express");
const router = express.Router();
const Workshop = require("../models/Workshop");

// Add Workshop
router.post("/", async (req, res) => {
    try {
        const workshop = new Workshop(req.body);
        await workshop.save();

        res.status(201).json({
            message: "Workshop added successfully!",
            workshop
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Get All Workshops
router.get("/", async (req, res) => {
    try {
        const workshops = await Workshop.find();
        res.json(workshops);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Register Student
router.post("/:id/register", async (req, res) => {
    try {
        const { studentName, rollNumber } = req.body;

        if (!studentName || !rollNumber) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const workshop = await Workshop.findById(req.params.id);

        if (!workshop) {
            return res.status(404).json({
                message: "Workshop not found"
            });
        }

        if (workshop.availableSeats <= 0) {
            return res.status(400).json({
                message: "No seats available"
            });
        }

        const exists = workshop.students.some(
            s => s.rollNumber === rollNumber
        );

        if (exists) {
            return res.status(400).json({
                message: "Student already registered"
            });
        }

        workshop.students.push({ studentName, rollNumber });
        workshop.availableSeats -= 1;

        await workshop.save();

        res.json({
            message: "Student registered successfully!",
            workshop
        });

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// Delete Workshop
router.delete("/:id", async (req, res) => {
    try {
        await Workshop.findByIdAndDelete(req.params.id);

        res.json({ message: "Workshop deleted successfully!" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
