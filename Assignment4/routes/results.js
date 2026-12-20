import { Router } from "express";
import mongoose from "mongoose";

const router = Router();
const assessmentSchema = new mongoose.Schema(
  { answers: Object, result: Object },
  { collection: "assessments" }
);
const Assessment = mongoose.models.Assessment
  || mongoose.model("Assessment", assessmentSchema);

router.get("/:assessmentId", async (request, response) => {
  const { assessmentId } = request.params;
  if (!mongoose.isValidObjectId(assessmentId)) {
    return response.status(400).json({ error: "The assessment ID is not valid." });
  }

  try {
    const assessment = await Assessment.findById(assessmentId).lean();
    if (!assessment) {
      return response.status(404).json({ error: "Assessment results were not found." });
    }
    return response.json({ assessmentId, result: assessment.result });
  } catch (error) {
    console.error("Could not load assessment results:", error);
    return response.status(500).json({ error: "Could not load assessment results." });
  }
});

export default router;
