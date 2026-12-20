import { Router } from "express";
import { generateText } from "ai";
import { google } from "@ai-sdk/google";
const router = Router();
const SYSTEM_PROMPT = `You are a friendly career advisor for students.

Use the student's interests and skills to suggest 3 suitable careers.

Return only valid JSON in this format:
{
    "recommendations": [
        {
            "career": "",
            "reason": "",
            "skills": ["", "", ""],
            "learningPath": ["", "", ""]
        }
    ]
}

Rules:
- Suggest exactly 3 different careers.
- Explain why each career matches the student's interests.
- Give 3 relevant skills for each career.
- Give 3 beginner learning steps for each career.
- Use simple English.
- Do not include markdown or extra text.
`;

router.post("/", async (req, res) => {
    try {
        const { interests } = req.body;

        if (typeof interests !== "string" || !interests.trim()) {
            return res.status(400).json({
                error: "Please describe your interests."
            });
        }

        const { text } = await generateText({
            model: google("gemini-3.5-flash-lite"),
            system: SYSTEM_PROMPT,
            prompt: "Student's interests: " + interests
        });

        const clean = text.replace(/```json|```/g, "").trim();
        const result = JSON.parse(clean);

        if (!Array.isArray(result.recommendations)) {
            throw new Error("Invalid AI response");
        }

        res.json(result);
    } catch (error) {
        console.error("Explore advisor error:", error);

        res.status(500).json({
            error: "Could not get career suggestions. Try again."
        });
    }
});

export default router;