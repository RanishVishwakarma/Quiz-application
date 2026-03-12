import mongoose from "mongoose";
const { Schema } = mongoose;

/** result model */
const resultSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
    },
    result: {
      type: Array,          // user selected options per question
      required: true,
      default: [],
    },
    attempts: {
      type: Number,
      default: 0,
    },
    points: {
      type: Number,
      default: 0,
    },
    achived: {
      type: String,         // Passed / Failed
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Results", resultSchema);
