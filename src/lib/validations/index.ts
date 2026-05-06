import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string(),
    role: z.enum(["student", "instructor"]).default("student"),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const updateUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  role: z.enum(["admin", "instructor", "student"]),
});

export const courseSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  price: z.number().min(0, "Price must be non-negative"),
  discountedPrice: z.number().min(0).optional(),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  category: z.string().min(1, "Category is required"),
  tags: z.array(z.string()).optional(),
  thumbnail: z.string().url("Invalid URL").optional().or(z.literal("")),
  status: z.enum(["draft", "published", "archived"]).default("draft"),
});

export const couponSchema = z.object({
  code: z
    .string()
    .min(4, "Code must be at least 4 characters")
    .max(20, "Code too long")
    .toUpperCase(),
  description: z.string().min(5, "Description is required"),
  discountType: z.enum(["percentage", "fixed"]),
  discountValue: z
    .number()
    .positive("Discount value must be positive")
    .refine((v) => v <= 100, "Percentage cannot exceed 100"),
  minOrderAmount: z.number().min(0).default(0),
  maxUsageLimit: z.number().positive("Usage limit must be positive"),
  expiresAt: z.string().refine((d) => new Date(d) > new Date(), "Expiry must be in the future"),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type CourseInput = z.infer<typeof courseSchema>;
export type CouponInput = z.infer<typeof couponSchema>;
