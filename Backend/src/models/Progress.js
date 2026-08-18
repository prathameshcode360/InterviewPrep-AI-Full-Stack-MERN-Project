import mongoose from "mongoose";

const progressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    questionsPracticed: {
      type: Number,
      default: 0,
    },
    totalInterviews: {
      type: Number,
      default: 0,
    },
    averageScore: {
      type: Number,
      default: 0,
    },
    bestScore: {
      type: Number,
      default: 0,
    },
    categoryPerformance: {
      type: Map,
      of: Number,
      default: {},
    },
    weakTopics: [String],
    strongTopics: [String],
    lastUpdated: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

const Progress = mongoose.model("Progress", progressSchema);
export default Progress;
