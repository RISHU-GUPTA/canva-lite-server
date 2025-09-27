import mongoose, { Schema } from "mongoose";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});
const projectSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    jsonData: {
      type: Object,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

export const Project = mongoose.model("Project", projectSchema);
