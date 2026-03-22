const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

mongoose.connect("mongodb://pushparathina075_db_user:2cUYsxrtLgwye3nB@ac-syyjzdd-shard-00-00.xpziakj.mongodb.net:27017,ac-syyjzdd-shard-00-01.xpziakj.mongodb.net:27017,ac-syyjzdd-shard-00-02.xpziakj.mongodb.net:27017/?ssl=true&replicaSet=atlas-16h8cg-shard-0&authSource=admin&appName=Cluster0")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

const userSchema = new mongoose.Schema({
  username: String,
  password: String
});

const User = mongoose.model("User", userSchema);

const movieSchema = new mongoose.Schema({
  title: String,
  genre: String,
  rating: Number,
  watched: { type: Boolean, default: false },
  favorite: { type: Boolean, default: false } // NEW
});

const Movie = mongoose.model("Movie", movieSchema);

app.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.send("User registered");
});

app.post("/login", async (req, res) => {
  const user = await User.findOne(req.body);
  if (user) {
    res.send("Login successful");
  } else {
    res.send("Invalid credentials");
  }
});

app.post("/movies", async (req, res) => {
  const movie = new Movie(req.body);
  await movie.save();
  res.send(movie);
});

app.get("/movies", async (req, res) => {
  const movies = await Movie.find();
  res.send(movies);
});

app.delete("/movies/:id", async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

app.put("movies/favorite/:id", async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  movie.favorite = !movie.favorite;
  await movie.save();
  res.send(movie);
});

app.put("/movies/:id", async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  movie.watched = !movie.watched;
  await movie.save();
  res.send(movie);
});

app.listen(3000, () => console.log("Server running on port 3000"));
