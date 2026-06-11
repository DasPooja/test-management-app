import { z } from "zod";

export const createTestSchema = z.object({
  subject: z.string().min(1, "Subject is required"),
  testName: z.string().min(1, "Test Name is required"),
  topic: z.string().min(1, "Topic is required"),
  subTopic: z.string().min(1, "Sub Topic is required"),
  duration: z.coerce.number().min(1, "Duration is required"),
  difficulty: z.string().min(1, "Difficulty is required"),

  wrongAnswer: z.number(),
  unattempted: z.number(),
  correctAnswer: z.number(),
  noOfQuestions: z.number().min(1),
});

export type CreateTestFormData =
  z.infer<typeof createTestSchema>;