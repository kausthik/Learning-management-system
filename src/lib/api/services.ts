import apiClient from "./client";
import { API_ROUTES } from "@/constants";
import type {
  ApiResponse,
  AuthTokens,
  LoginCredentials,
  PaginatedResponse,
  QueryParams,
  RegisterCredentials,
  User,
  Course,
  Payment,
  Coupon,
} from "@/types";

function buildQueryString(params: QueryParams): string {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
  });
  return qs.toString() ? `?${qs.toString()}` : "";
}

export const authService = {
  login: async (credentials: LoginCredentials) => {
    const { data } = await apiClient.post<ApiResponse<{ user: User; tokens: AuthTokens }>>(
      API_ROUTES.AUTH.LOGIN,
      credentials
    );
    return data;
  },

  register: async (credentials: RegisterCredentials) => {
    const { data } = await apiClient.post<ApiResponse<{ user: User; tokens: AuthTokens }>>(
      API_ROUTES.AUTH.REGISTER,
      credentials
    );
    return data;
  },

  logout: async () => {
    const { data } = await apiClient.post<ApiResponse<null>>(API_ROUTES.AUTH.LOGOUT);
    return data;
  },

  getMe: async () => {
    const { data } = await apiClient.get<ApiResponse<User>>(API_ROUTES.AUTH.ME);
    return data;
  },
};

export const userService = {
  getAll: async (params: QueryParams = {}) => {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<User>>>(
      `${API_ROUTES.USERS.BASE}${buildQueryString(params)}`
    );
    return data;
  },

  getById: async (id: string) => {
    const { data } = await apiClient.get<ApiResponse<User>>(API_ROUTES.USERS.BY_ID(id));
    return data;
  },

  update: async (id: string, payload: Partial<User>) => {
    const { data } = await apiClient.put<ApiResponse<User>>(
      API_ROUTES.USERS.BY_ID(id),
      payload
    );
    return data;
  },

  delete: async (id: string) => {
    const { data } = await apiClient.delete<ApiResponse<null>>(API_ROUTES.USERS.BY_ID(id));
    return data;
  },

  toggleStatus: async (id: string) => {
    const { data } = await apiClient.patch<ApiResponse<User>>(
      API_ROUTES.USERS.TOGGLE_STATUS(id)
    );
    return data;
  },
};

export const courseService = {
  getAll: async (params: QueryParams = {}) => {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Course>>>(
      `${API_ROUTES.COURSES.BASE}${buildQueryString(params)}`
    );
    return data;
  },

  getById: async (id: string) => {
    const { data } = await apiClient.get<ApiResponse<Course>>(API_ROUTES.COURSES.BY_ID(id));
    return data;
  },

  create: async (payload: Partial<Course>) => {
    const { data } = await apiClient.post<ApiResponse<Course>>(
      API_ROUTES.COURSES.BASE,
      payload
    );
    return data;
  },

  update: async (id: string, payload: Partial<Course>) => {
    const { data } = await apiClient.put<ApiResponse<Course>>(
      API_ROUTES.COURSES.BY_ID(id),
      payload
    );
    return data;
  },

  delete: async (id: string) => {
    const { data } = await apiClient.delete<ApiResponse<null>>(API_ROUTES.COURSES.BY_ID(id));
    return data;
  },

  publish: async (id: string) => {
    const { data } = await apiClient.patch<ApiResponse<Course>>(API_ROUTES.COURSES.PUBLISH(id));
    return data;
  },

  enroll: async (id: string) => {
    const { data } = await apiClient.post<ApiResponse<null>>(API_ROUTES.COURSES.ENROLL(id));
    return data;
  },
};

export const paymentService = {
  getAll: async (params: QueryParams = {}) => {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Payment>>>(
      `${API_ROUTES.PAYMENTS.BASE}${buildQueryString(params)}`
    );
    return data;
  },

  getById: async (id: string) => {
    const { data } = await apiClient.get<ApiResponse<Payment>>(
      API_ROUTES.PAYMENTS.BY_ID(id)
    );
    return data;
  },

  refund: async (id: string) => {
    const { data } = await apiClient.post<ApiResponse<Payment>>(
      API_ROUTES.PAYMENTS.REFUND(id)
    );
    return data;
  },

  getStats: async () => {
    const { data } = await apiClient.get<
      ApiResponse<{
        totalRevenue: number;
        totalTransactions: number;
        successRate: number;
        refundedAmount: number;
      }>
    >(API_ROUTES.PAYMENTS.STATS);
    return data;
  },
};

export const couponService = {
  getAll: async (params: QueryParams = {}) => {
    const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Coupon>>>(
      `${API_ROUTES.COUPONS.BASE}${buildQueryString(params)}`
    );
    return data;
  },

  getById: async (id: string) => {
    const { data } = await apiClient.get<ApiResponse<Coupon>>(
      API_ROUTES.COUPONS.BY_ID(id)
    );
    return data;
  },

  create: async (payload: Partial<Coupon>) => {
    const { data } = await apiClient.post<ApiResponse<Coupon>>(
      API_ROUTES.COUPONS.BASE,
      payload
    );
    return data;
  },

  update: async (id: string, payload: Partial<Coupon>) => {
    const { data } = await apiClient.put<ApiResponse<Coupon>>(
      API_ROUTES.COUPONS.BY_ID(id),
      payload
    );
    return data;
  },

  delete: async (id: string) => {
    const { data } = await apiClient.delete<ApiResponse<null>>(
      API_ROUTES.COUPONS.BY_ID(id)
    );
    return data;
  },

  validate: async (code: string, courseId?: string) => {
    const { data } = await apiClient.post<
      ApiResponse<{ coupon: Coupon; discountAmount: number }>
    >(API_ROUTES.COUPONS.VALIDATE, { code, courseId });
    return data;
  },

  toggle: async (id: string) => {
    const { data } = await apiClient.patch<ApiResponse<Coupon>>(
      API_ROUTES.COUPONS.TOGGLE(id)
    );
    return data;
  },
};
