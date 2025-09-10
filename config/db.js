const mongoose = require("mongoose");

const DBConnection = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(
      `Database Connected ${conn.connection.host}: ${conn.connection.name}`
    );
  } catch (err) {
    console.log(`Error occured: ${err.name} ${err.message}`);
  }
};
module.exports = DBConnection;
