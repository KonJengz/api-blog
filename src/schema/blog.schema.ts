import { z } from "zod";

export const createSchema = z.object({
  title: z.string("Title must be a string").min(1, "Title is required"),
  content: z.string("Content must be a string").min(1, "Content is required"),
});

export const getBlogSchema = z.object({
  id: z.string("Id must be a string").min(1, "Id is required"),
});

export const getBlogByUserIdSchema = z.object({
  userId: z.string("User id must be a string").min(1, "User id is required"),
});

export const updateSchema = z
  .object({
    title: z
      .string("Title must be a string")
      .min(1, "Title is required")
      .optional(),
    content: z
      .string("Content must be a string")
      .min(1, "Content is required")
      .optional(),
    status: z.boolean("Status must be a boolean").optional(),
    deletedAt: z.date("Deleted at must be a date").optional(),
  })
  .refine(
    (data) =>
      Object.values(data).some(
        (value) => value !== undefined && value !== null,
      ),
    {
      message: "At least one field is required",
    },
  );

export type CreateInput = z.infer<typeof createSchema>;
export type GetBlogInput = z.infer<typeof getBlogSchema>;
export type GetBlogByUserIdInput = z.infer<typeof getBlogByUserIdSchema>;
export type UpdateInput = z.infer<typeof updateSchema>;
