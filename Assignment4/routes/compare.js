import { Router } from "express";
import mongoose from "mongoose";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";

const router = Router();

const comparisonSchema = new mongoose.Schema(
  {
    careers: [String],
    result: Object,
  },
  { timestamps: true }
);
const Comparison =
  mongoose.models.comparison || mongoose.model("comparison", comparisonSchema);

const SYSTEM_PROMPT = `You are a career guidance counselor for students.
Compare the careers the user gives you.
Reply with ONLY valid JSON, with no extra text and no markdown fences, in this exact shape:
{"careers":[{"name":"","responsibilities":"","skills":"","degree":"","tools":"","entryRoles":"","growth":"","suitsPeople":"","thinkIf":["","",""]}]}
Rules: one object per career, in the same order as given. Keep each value to one or two short sentences. Write in simple English for students. Always fill thinkIf with exactly 3 short sentences, each starting with "You", describing who should choose this career. Never leave thinkIf empty.`;

router.get("/ping", (req, res) => res.json({ ok: true }));

router.post("/", async (req, res) => {
  try {
    const careers = req.body.careers;
    if (!Array.isArray(careers) || careers.length < 2 || careers.length > 4) {
      return res.status(400).json({ error: "Send 2 to 4 careers." });
    }

    const { text } = await generateText({
      model: google("gemini-3.5-flash-lite"),
      system: SYSTEM_PROMPT,
      prompt: "Compare these careers: " + careers.join(", "),
    });

    const clean = text.replace(/```json|```/g, "").trim();
    const result = JSON.parse(clean);

    await Comparison.create({ careers, result });
    res.json(result);
  } catch (err) {
    console.error("Compare error:", err);
    res.status(500).json({ error: "Could not compare careers. Try again." });
  }
});

export default router;