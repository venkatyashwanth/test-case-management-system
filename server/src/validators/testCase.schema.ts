import { z } from "zod";

export const createTestCaseSchema = z.object({
  title: z
    .string({ error: "Title must be a string." })
    .trim()
    .min(3, "Title must be at least 3 characters.")
    .max(150, "Title cannot exceed 150 characters."),
  description: z
    .string({ error: "Description must be a string." })
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description cannot exceed 1000 characters"),
});

export type CreateTestCaseInput = z.infer<typeof createTestCaseSchema>;
