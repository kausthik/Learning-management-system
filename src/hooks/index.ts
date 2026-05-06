import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/authStore";
import {
  authService,
  userService,
  courseService,
  paymentService,
  couponService,
} from "@/lib/api/services";
import type {
  User,
  Course,
  Payment,
  Coupon,
  PaginatedResponse,
  QueryParams,
  LoginCredentials,
  RegisterCredentials,
} from "@/types";

export function useAuth() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading, setAuth, clearAuth, setLoading } = useAuthStore();

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      setLoading(true);
      try {
        const res = await authService.login(credentials);
        setAuth(res.data.user, res.data.tokens);
        toast.success("Welcome back!");
        router.push("/dashboard");
      } catch (err: unknown) {
        const message = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Login failed";
        toast.error(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setAuth, setLoading, router]
  );

  const register = useCallback(
    async (credentials: RegisterCredentials) => {
      setLoading(true);
      try {
        const res = await authService.register(credentials);
        setAuth(res.data.user, res.data.tokens);
        toast.success("Account created successfully!");
        router.push("/dashboard");
      } catch (err: unknown) {
        const message = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Registration failed";
        toast.error(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [setAuth, setLoading, router]
  );

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      clearAuth();
      router.push("/auth/login");
      toast.success("Logged out successfully");
    }
  }, [clearAuth, router]);

  return { user, isAuthenticated, isLoading, login, register, logout };
}

function usePaginatedList<T>(
  fetchFn: (params: QueryParams) => Promise<{ data: PaginatedResponse<T> }>
) {
  const [data, setData] = useState<T[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [params, setParams] = useState<QueryParams>({ page: 1, limit: 10 });

  const fetch = useCallback(
    async (overrideParams?: QueryParams) => {
      setIsLoading(true);
      try {
        const merged = { ...params, ...overrideParams };
        const res = await fetchFn(merged);
        setData(res.data.data);
        setTotal(res.data.total);
        setTotalPages(res.data.totalPages);
      } catch {
        toast.error("Failed to fetch data");
      } finally {
        setIsLoading(false);
      }
    },
    [fetchFn, params]
  );

  useEffect(() => {
    fetch();
  }, []);

  return { data, total, totalPages, isLoading, params, setParams, refetch: fetch };
}

export function useUsers(initialParams?: QueryParams) {
  const list = usePaginatedList<User>((p) => userService.getAll(p));

  const deleteUser = useCallback(async (id: string) => {
    try {
      await userService.delete(id);
      toast.success("User deleted");
      list.refetch();
    } catch {
      toast.error("Failed to delete user");
    }
  }, [list]);

  const toggleStatus = useCallback(async (id: string) => {
    try {
      await userService.toggleStatus(id);
      list.refetch();
    } catch {
      toast.error("Failed to update status");
    }
  }, [list]);

  return { ...list, deleteUser, toggleStatus };
}

export function useCourses(initialParams?: QueryParams) {
  const list = usePaginatedList<Course>((p) => courseService.getAll(p));

  const deleteCourse = useCallback(async (id: string) => {
    try {
      await courseService.delete(id);
      toast.success("Course deleted");
      list.refetch();
    } catch {
      toast.error("Failed to delete course");
    }
  }, [list]);

  const publishCourse = useCallback(async (id: string) => {
    try {
      await courseService.publish(id);
      toast.success("Course published");
      list.refetch();
    } catch {
      toast.error("Failed to publish course");
    }
  }, [list]);

  return { ...list, deleteCourse, publishCourse };
}

export function usePayments(initialParams?: QueryParams) {
  const list = usePaginatedList<Payment>((p) => paymentService.getAll(p));

  const refundPayment = useCallback(async (id: string) => {
    try {
      await paymentService.refund(id);
      toast.success("Refund initiated");
      list.refetch();
    } catch {
      toast.error("Failed to initiate refund");
    }
  }, [list]);

  return { ...list, refundPayment };
}

export function useCoupons(initialParams?: QueryParams) {
  const list = usePaginatedList<Coupon>((p) => couponService.getAll(p));

  const deleteCoupon = useCallback(async (id: string) => {
    try {
      await couponService.delete(id);
      toast.success("Coupon deleted");
      list.refetch();
    } catch {
      toast.error("Failed to delete coupon");
    }
  }, [list]);

  const toggleCoupon = useCallback(async (id: string) => {
    try {
      await couponService.toggle(id);
      list.refetch();
    } catch {
      toast.error("Failed to toggle coupon");
    }
  }, [list]);

  return { ...list, deleteCoupon, toggleCoupon };
}
