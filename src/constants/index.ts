export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api";

export const API_ROUTES = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
    ME: "/auth/me",
  },
  USERS: {
    BASE: "/users",
    BY_ID: (id: string) => `/users/${id}`,
    TOGGLE_STATUS: (id: string) => `/users/${id}/toggle-status`,
  },
  COURSES: {
    BASE: "/courses",
    BY_ID: (id: string) => `/courses/${id}`,
    PUBLISH: (id: string) => `/courses/${id}/publish`,
    ENROLL: (id: string) => `/courses/${id}/enroll`,
  },
  PAYMENTS: {
    BASE: "/payments",
    BY_ID: (id: string) => `/payments/${id}`,
    REFUND: (id: string) => `/payments/${id}/refund`,
    STATS: "/payments/stats",
  },
  COUPONS: {
    BASE: "/coupons",
    BY_ID: (id: string) => `/coupons/${id}`,
    VALIDATE: "/coupons/validate",
    TOGGLE: (id: string) => `/coupons/${id}/toggle`,
  },
} as const;

export const APP_NAME = "LearnHub";
export const APP_DESCRIPTION = "Your gateway to world-class education";

export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 10,
} as const;

export const ROLES = {
  ADMIN: "admin",
  INSTRUCTOR: "instructor",
  STUDENT: "student",
} as const;

export const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "LayoutDashboard",
    roles: ["admin", "instructor", "student"],
  },
  {
    label: "Users",
    href: "/users",
    icon: "Users",
    roles: ["admin"],
  },
  {
    label: "Courses",
    href: "/courses",
    icon: "BookOpen",
    roles: ["admin", "instructor", "student"],
  },
  {
    label: "Payments",
    href: "/payments",
    icon: "CreditCard",
    roles: ["admin", "instructor"],
  },
  {
    label: "Coupons",
    href: "/coupons",
    icon: "Tag",
    roles: ["admin"],
  },
] as const;

export const COURSE_LEVELS = ["beginner", "intermediate", "advanced"] as const;
export const COURSE_STATUSES = ["draft", "published", "archived"] as const;
export const COURSE_CATEGORIES = [
  "Web Development",
  "Mobile Development",
  "Data Science",
  "Machine Learning",
  "DevOps",
  "Cybersecurity",
  "Design",
  "Business",
  "Marketing",
  "Finance",
] as const;

export const PAYMENT_STATUSES = ["pending", "completed", "failed", "refunded"] as const;
export const PAYMENT_METHODS = ["card", "upi", "netbanking", "wallet"] as const;

export const DISCOUNT_TYPES = ["percentage", "fixed"] as const;
export const COUPON_STATUSES = ["active", "inactive", "expired"] as const;
