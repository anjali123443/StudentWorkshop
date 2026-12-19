
const mongoose = require("mongoose");

const workshopSchema = new mongoose.Schema({
    workshopName: {
        type: String,
        required: true
    },
    trainerName: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    availableSeats: {
        type: Number,
        required: true,
        min: 0
    },
    students: [
        {
            studentName: String,
            rollNumber: String
        }
    ]
});

module.exports = mongoose.model("Workshop", workshopSchema);
