const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const app = express();
const pinRoute = require("./routes/pins");
const userRoute = require("./routes/users");

mongoose.set("strictQuery", true);

// Runs dotenv
dotenv.config();

app.use(cors());
app.use(express.json());

// Runs mongoose
mongoose
  .connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => console.log(err));

// Runs Express

app.use("/api/pins/", pinRoute);
app.use("/api/users", userRoute);

app.listen(8800, () => {
  console.log("-Server Running-");
});
