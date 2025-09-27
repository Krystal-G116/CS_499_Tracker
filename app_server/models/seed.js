// const Mongoose = require('./db');
const Vehicle = require('./vehicles');

var fs = require('fs');
var csv = require('csv-parser');

var entries = [];
var length = 20;
var counter = 0;

const pathName = './public/data/used_cars_data_trimmed.csv';

fs.createReadStream(pathName).pipe(csv())
  .on('data', (row) => {
    if (counter < length) {
        entries.push({
            vin: row.vin,
            make: row.make_name,
            model: row.model_name,
            year: row.year,
            vehicleType: row.trim_name,
            seats: row.maximum_seating,
            avgMpg: row.highway_fuel_economy,
            img: row.main_picture_url,
            mileage: row.mileage
        });
        counter++;
    }
  })
  .on('end', () => {
    console.log('Entries successfully loaded.');
  })
  .on('error', (err) => {
    console.log('Error encountered while parsing: ', err);
  });