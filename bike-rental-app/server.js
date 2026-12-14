require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bike-rental application." });
});

require("./app/routes/bikecategory.routes")(app);
require("./app/routes/rentalpoint.routes")(app);
require("./app/routes/bike.routes")(app);
require("./app/routes/client.routes")(app);
require("./app/routes/employee.routes")(app);
require("./app/routes/tariff.routes")(app);
require("./app/routes/tariffprice.routes")(app);
require("./app/routes/contract.routes")(app);
require("./app/routes/contractitem.routes")(app);
require("./app/routes/payment.routes")(app);
require("./app/routes/maintenance.routes")(app);

// set port, listen for requests
const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
