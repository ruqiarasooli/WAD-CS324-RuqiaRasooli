import { Router } from "express";
import mongoose from "mongoose";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";
import { z } from "zod";

const router = Router();

const answersSchema = z.record(
  z.string(),
  z.union([z.string(), z.array(z.string())])
);

const resultSchema = z.object({
  summary: z.string(),
  careers: z.array(z.object({
    title: z.string(),
    match: z.number().min(0).max(100),
    why: z.string(),
    skills: z.array(z.string()).length(3),
    nextSteps: z.array(z.string()).length(3)
  })).length(3)
});

const assessmentSchema = new mongoose.Schema(
  { answers: Object, result: Object },
  { timestamps: true, collection: "assessments" }
);
const Assessment = mongoose.models.Assessment
  || mongoose.model("Assessment", assessmentSchema);

const systemPrompt = `You are a friendly career guidance counselor for students.
Use the student's assessment answers to suggest exactly 3 different career matches, best match first.
Return valid JSON only, with no markdown fences, in this exact shape:
{"summary":"Two short sentences about the student's strengths.","careers":[{"title":"Career name","match":85,"why":"One or two short sentences connecting the career to the student's answers.","skills":["Skill one","Skill two","Skill three"],"nextSteps":["First step","Second step","Third step"]}]}
For each career, include exactly 3 skills and exactly 3 beginner-friendly next steps. Use simple English. Do not promise jobs, salaries, admissions, or outcomes.`;

router.post("/", async (request, response) => {
  const parsedAnswers = answersSchema.safeParse(request.body?.answers);
  if (!parsedAnswers.success || Object.keys(parsedAnswers.data || {}).length === 0) {
    return response.status(400).json({ error: "Please complete the assessment first." });
  }

  try {
    const { text } = await generateText({
      model: google("gemini-3.5-flash-lite"),
      system: systemPrompt,
      prompt: `Student assessment answers:\n${JSON.stringify(parsedAnswers.data, null, 2)}`
    });

    const cleanText = text.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    const parsedResult = resultSchema.safeParse(JSON.parse(cleanText));
    if (!parsedResult.success) {
      throw new Error("The AI response did not match the required result format.");
    }

    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URI);
    } else if (mongoose.connection.readyState === 2) {
      await mongoose.connection.asPromise();
    }
    if (mongoose.connection.readyState !== 1) throw new Error("MongoDB is not connected.");

    const savedAssessment = await Assessment.create({
      answers: parsedAnswers.data,
      result: parsedResult.data
    });

    return response.json({
      assessmentId: savedAssessment._id.toString(),
      result: parsedResult.data
    });
  } catch (error) {
    console.error("Assessment request failed:", error);
    return response.status(500).json({
      error: "Could not create and save your career recommendations. Please try again."
    });
  }
});

export default router;
