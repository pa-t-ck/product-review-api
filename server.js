const mongoose = require("mongoose");
const dns = require("node:dns");
const dotenv = require("dotenv");
const app = require("./app");

dotenv.config();

if (process.env.DNS_SERVERS) {
  dns.setServers(
    process.env.DNS_SERVERS.split(",").map((server) => server.trim())
  );
}

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });

// const mongoose = require("mongoose");
// const dns = require("node:dns");
// const dotenv = require("dotenv");
// const app = require("./app");

// dotenv.config();

// if (process.env.DNS_SERVERS) {
//   dns.setServers(
//     process.env.DNS_SERVERS.split(",").map((server) => server.trim())
//   );
// }

// const PORT = process.env.PORT || 5000;
// // app.listen(PORT, () => {
// //   console.log(`Server running on port ${PORT}`);
// // });
// mongoose
//   .connect(process.env.MONGODB_URI)
//   .then(() => {
//     console.log("MongoDB connected successfully");

//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   })
//   .catch((error) => {
//     console.error("MongoDB connection failed:", error.message);
//   });
