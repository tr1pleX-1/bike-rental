require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();

var corsOptions = {
  origin: "http://localhost:8081"
};

app.use(cors(corsOptions));

const PORT = process.env.NODE_DOCKER_PORT || 8080;

// Swagger setup
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Bike-Rental API",
      version: "1.0.0",
      description: "API приложения «Прокат велосипедов»",
    },
    servers: [
      {
        // снаружи контейнера приложение доступно на NODE_LOCAL_PORT (6868)
        url: `http://localhost:${process.env.NODE_LOCAL_PORT || PORT}`,
      },
    ],
  },
  apis: ["./app/routes/*.routes.js"], // files containing annotations
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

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
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
