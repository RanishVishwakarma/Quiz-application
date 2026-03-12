import mongoose from "mongoose";
const { Schema } = mongoose;

const questionSchema = new Schema(
  {
    question: {
      type: String,
      required: true,
    },

    options: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => arr.length === 3,
        message: "Exactly 3 options required",
      },
    },

    answer: {
      type: Number,
      required: true,
      min: 0,
      max: 2,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Question", questionSchema);
