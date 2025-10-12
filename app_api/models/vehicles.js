/* 
    Necessary Vehicle Data

    - Make (string)
    - Model (string)
    - Year (number)
    - Seats (number)
    - Type (string)
    - Average MPG (number)
    - Image (image file path)
    - Mileage (number)
    - VIN (string; admin only)
    - Maintenance Schedule (string; admin only)
    - Reviews (array of review)
    - Appointment (none or one; admin visible, one user visible)
    
*/
/*
    Additional information to include:
    - rental price per day
    - current location
*/
const { default: mongoose } = require("mongoose");

const vehicleSchema = new mongoose.Schema({
    vin: { type: String, required: true },
    make : { type: String, required: true },
    model : { type: String, required: true },
    year : { type: Number, required: true},
    vehicleType : { type: String, required: true, index: true},
    seats: { type: String },
    avgMpg : { type: Number }, // calculated
    img : { type: String },
    mileage : { type: Number, required: true },
    maintenance : { type: String }, // 
    reviews : { type: [String] }, // separate schema
    appt: { type: String } // separate schema
});

const Vehicle = mongoose.model('vehicles', vehicleSchema);

module.exports = Vehicle;