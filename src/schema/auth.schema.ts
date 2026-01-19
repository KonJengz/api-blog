import { z } from "zod";

export const registerSchema = z.object({
  username: z
    .string("username is required")
    .min(3, "username must be at least 3 characters")
    .max(20, "username must be at most 20 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "username can only contain letters, numbers, and underscores",
    ),
  password: z
    .string("password is required")
    .min(6, "password must be at least 6 characters")
    .max(100, "password must be at most 100 characters"),
  role: z
    .enum(["USER", "ADMIN"], {
      message: "role must be either USER or ADMIN",
    })
    .optional(),
});

export const loginSchema = z.object({
  username: z.string("username is required").min(1, "username is required"),
  password: z.string("password is required").min(1, "password is required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
