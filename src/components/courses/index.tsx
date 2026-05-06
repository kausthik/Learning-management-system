"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  BookOpen,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Star,
  Users,
  Clock,
  Globe,
} from "lucide-react";
import {
  Button,
  Badge,
  Card,
  CardHeader,
  ConfirmDialog,
  EmptyState,
  Input,
  Modal,
  PageLoader,
  Pagination,
  Select,
} from "@/components/ui";
import { courseSchema, type CourseInput } from "@/lib/validations";
import { formatCurrency, truncate } from "@/lib/utils";
import { COURSE_CATEGORIES, COURSE_LEVELS } from "@/constants";
import type { Course } from "@/types";

function StatusBadge({ status }: { status: Course["status"] }) {
  const map: Record<Course["status"], "success" | "warning" | "default"> = {
    published: "success",
    draft: "warning",
    archived: "default",
  };
  return <Badge variant={map[status]}>{status}</Badge>;
}

function LevelBadge({ level }: { level: Course["level"] }) {
  const map: Record<Course["level"], "info" | "warning" | "danger"> = {
    beginner: "info",
    intermediate: "warning",
    advanced: "danger",
  };
  return <Badge variant={map[level]}>{level}</Badge>;
}

interface CourseCardProps {
  course: Course;
  onEdit: (course: Course) => void;
  onDelete: (id: string) => void;
  onPublish: (id: string) => void;
}

export function CourseCard({ course, onEdit, onDelete, onPublish }: CourseCardProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <>
      <Card padding="none" className="overflow-hidden group">
        <div className="relative h-40 bg-gradient-to-br from-primary-900 to-surface-200 overflow-hidden">
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              <BookOpen className="h-12 w-12 text-primary-400/50" />
            </div>
          )}
          <div className="absolute top-3 left-3">
            <StatusBadge status={course.status} />
          </div>
          <div className="absolute top-3 right-3">
            <LevelBadge level={course.level} />
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-white mb-1 leading-tight">
            {truncate(course.title, 60)}
          </h3>
          <p className="text-xs text-slate-400 mb-3">
            by {course.instructor?.name ?? "Unknown"}
          </p>

          <div className="flex items-center gap-3 text-xs text-slate-400 mb-4">
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 text-amber-400 fill-current" />
              {course.rating.toFixed(1)}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {course.enrollmentCount}
            </span>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-lg font-bold text-white">
                {formatCurrency(course.discountedPrice ?? course.price)}
              </span>
              {course.discountedPrice && (
                <span className="text-xs text-slate-500 line-through ml-2">
                  {formatCurrency(course.price)}
                </span>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            {course.status === "draft" && (
              <Button
                size="sm"
                leftIcon={<Globe className="h-3.5 w-3.5" />}
                onClick={() => onPublish(course._id)}
                className="flex-1"
              >
                Publish
              </Button>
            )}
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<Edit className="h-3.5 w-3.5" />}
              onClick={() => onEdit(course)}
            />
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              onClick={() => setDeleteOpen(true)}
              className="text-red-400 hover:text-red-300 border-red-500/30 hover:border-red-400/50"
            />
          </div>
        </div>
      </Card>

      <ConfirmDialog
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          onDelete(course._id);
          setDeleteOpen(false);
        }}
        title="Delete Course"
        description={`"${course.title}" will be permanently deleted along with all its lessons and enrollments.`}
        confirmLabel="Delete Course"
      />
    </>
  );
}

interface CourseGridProps {
  courses: Course[];
  isLoading: boolean;
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  onEdit: (course: Course) => void;
  onDelete: (id: string) => void;
  onPublish: (id: string) => void;
}

export function CourseGrid({
  courses,
  isLoading,
  totalPages,
  currentPage,
  onPageChange,
  onEdit,
  onDelete,
  onPublish,
}: CourseGridProps) {
  if (isLoading) return <PageLoader />;

  if (courses.length === 0)
    return (
      <EmptyState
        icon={<BookOpen className="h-6 w-6" />}
        title="No courses found"
        description="Create your first course to get started"
      />
    );

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {courses.map((course) => (
          <CourseCard
            key={course._id}
            course={course}
            onEdit={onEdit}
            onDelete={onDelete}
            onPublish={onPublish}
          />
        ))}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </>
  );
}

interface CourseFiltersProps {
  search: string;
  level: string;
  status: string;
  onSearchChange: (v: string) => void;
  onLevelChange: (v: string) => void;
  onStatusChange: (v: string) => void;
}

export function CourseFilters({
  search,
  level,
  status,
  onSearchChange,
  onLevelChange,
  onStatusChange,
}: CourseFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
      <Input
        placeholder="Search courses..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        leftIcon={<Search className="h-4 w-4" />}
        className="sm:max-w-xs"
      />
      <Select
        value={level}
        onChange={(e) => onLevelChange(e.target.value)}
        options={[
          { label: "All levels", value: "" },
          ...COURSE_LEVELS.map((l) => ({ label: l, value: l })),
        ]}
        className="sm:w-40"
      />
      <Select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        options={[
          { label: "All statuses", value: "" },
          { label: "Published", value: "published" },
          { label: "Draft", value: "draft" },
          { label: "Archived", value: "archived" },
        ]}
        className="sm:w-40"
      />
    </div>
  );
}

interface CourseFormModalProps {
  course?: Course;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CourseInput) => Promise<void>;
}

export function CourseFormModal({ course, isOpen, onClose, onSubmit }: CourseFormModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CourseInput>({
    resolver: zodResolver(courseSchema),
    defaultValues: course
      ? {
          title: course.title,
          description: course.description,
          price: course.price,
          level: course.level,
          category: course.category,
          status: course.status,
        }
      : { status: "draft" },
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={course ? "Edit Course" : "New Course"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Course Title"
          placeholder="e.g. Complete React Developer Course"
          error={errors.title?.message}
          {...register("title")}
        />
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1.5">Description</label>
          <textarea
            {...register("description")}
            rows={3}
            placeholder="What will students learn?"
            className="w-full bg-surface-50 border border-surface-100 text-white placeholder-slate-500 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          {errors.description && (
            <p className="mt-1 text-xs text-red-400">{errors.description.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price (₹)"
            type="number"
            placeholder="999"
            error={errors.price?.message}
            {...register("price", { valueAsNumber: true })}
          />
          <Input
            label="Discounted Price (₹)"
            type="number"
            placeholder="799"
            {...register("discountedPrice", { valueAsNumber: true })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Level"
            options={COURSE_LEVELS.map((l) => ({ label: l, value: l }))}
            error={errors.level?.message}
            {...register("level")}
          />
          <Select
            label="Category"
            options={COURSE_CATEGORIES.map((c) => ({ label: c, value: c }))}
            error={errors.category?.message}
            {...register("category")}
          />
        </div>

        <Input
          label="Thumbnail URL"
          placeholder="https://example.com/image.jpg"
          error={errors.thumbnail?.message}
          {...register("thumbnail")}
        />

        <div className="flex gap-3 justify-end pt-2">
          <Button variant="ghost" type="button" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {course ? "Save Changes" : "Create Course"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export function CoursePageHeader({ onAdd }: { onAdd: () => void }) {
  return (
    <CardHeader
      title="Course Management"
      subtitle="Create, manage, and publish your courses"
      action={
        <Button leftIcon={<Plus className="h-4 w-4" />} onClick={onAdd}>
          New Course
        </Button>
      }
    />
  );
}
