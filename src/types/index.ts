export interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "instructor" | "student";
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
  role?: "instructor" | "student";
}

export type CourseStatus = "draft" | "published" | "archived";
export type CourseLevel = "beginner" | "intermediate" | "advanced";

export interface Lesson {
  _id: string;
  title: string;
  description: string;
  videoUrl?: string;
  duration: number;
  order: number;
  isFree: boolean;
}

export interface Section {
  _id: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface Course {
  _id: string;
  title: string;
  description: string;
  thumbnail?: string;
  price: number;
  discountedPrice?: number;
  level: CourseLevel;
  status: CourseStatus;
  category: string;
  tags: string[];
  instructor: User;
  sections: Section[];
  enrollmentCount: number;
  rating: number;
  ratingCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Enrollment {
  _id: string;
  user: User;
  course: Course;
  progress: number;
  completedLessons: string[];
  enrolledAt: string;
}

export type PaymentStatus = "pending" | "completed" | "failed" | "refunded";
export type PaymentMethod = "card" | "upi" | "netbanking" | "wallet";

export interface Payment {
  _id: string;
  user: User;
  course: Course;
  amount: number;
  status: PaymentStatus;
  method: PaymentMethod;
  transactionId: string;
  couponUsed?: Coupon;
  discountAmount: number;
  createdAt: string;
}

export type DiscountType = "percentage" | "fixed";
export type CouponStatus = "active" | "inactive" | "expired";

export interface Coupon {
  _id: string;
  code: string;
  description: string;
  discountType: DiscountType;
  discountValue: number;
  minOrderAmount: number;
  maxUsageLimit: number;
  usedCount: number;
  applicableCourses: Course[] | "all";
  expiresAt: string;
  status: CouponStatus;
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
  status: number;
}

export interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  [key: string]: string | number | boolean | undefined;
}
