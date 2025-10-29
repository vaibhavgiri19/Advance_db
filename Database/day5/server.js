const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/bookReviewDB")
  .then(() => console.log(" MongoDB Connected"))
  .catch((err) => console.log(" Connection Error:", err));

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ["reader", "critic"], required: true },
  password: { type: String, required: true, minLength: 6 },
  joinedAt: { type: Date, default: Date.now },
});

const User = mongoose.model("User", userSchema);

const reviewSchema = new mongoose.Schema({
  bookTitle: { type: String, required: true },
  reviewText: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
});

const Review = mongoose.model("Review", reviewSchema);

app.post("/addUser", (req, res) => {
  User.create(req.body)
    .then((user) => res.json({ message: "User created successfully", user }))
    .catch((err) => res.status(400).json({ error: err.message }));
});

app.post("/addReview", (req, res) => {
  Review.create(req.body)
    .then((review) => res.json({ message: "Review added successfully", review }))
    .catch((err) => res.status(400).json({ error: err.message }));
});

app.get("/reviews/:userId", (req, res) => {
  Review.find({ reviewedBy: req.params.userId })
    .populate("reviewedBy")
    .then((reviews) => res.json(reviews))
    .catch((err) => res.status(400).json({ error: err.message }));
});

app.listen(3000, () => console.log("Server running on port 3000"));
