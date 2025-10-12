const Mongoose = require('./db');
const Vehicle = require('./vehicles');

var fs = require('fs');
var csv = require('csv-parser');

var entries = [];

var makeTags = new Set();
var modelTags = new Set();
var yearTags = new Set();
var typeTags = new Set();
var seatTags = new Set();

var length = 20;
var counter = 0;

const pathName = './public/data/used_cars_data_trimmed.csv';

function initEntries () {
  let initialised = false;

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

          makeTags.add(row.make_name);
          modelTags.add(row.model_name);
          yearTags.add(row.year);
          typeTags.add(row.vehicleType);
          seatTags.add(row.maximum_seating);

          counter++;
      }
    })
    .on('end', () => {
      console.log('Entries successfully loaded.');
      initialised = true;
    })
    .on('error', (err) => {
      console.log('Error encountered while parsing: ', err);
    });
}

initEntries();

const seedDB = async() => {
  await Vehicle.deleteMany({});
  await Vehicle.insertMany(entries);
};

seedDB().then(async() => {
  await Mongoose.connection.close();
  process.exit(0);
});
//modelTags = [...modelTags];
/*
module.exports = {
  entries,
  makeTags,
  modelTags,
  yearTags,
  typeTags,
  seatTags
};*/