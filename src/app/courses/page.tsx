"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout";
import { Card } from "@/components/ui";
import {
  CourseGrid,
  CourseFilters,
  CourseFormModal,
  CoursePageHeader,
} from "@/components/courses";
import { useCourses } from "@/hooks";
import { courseService } from "@/lib/api/services";
import toast from "react-hot-toast";
import type { Course } from "@/types";
import type { CourseInput } from "@/lib/validations";

export default function CoursesPage() {
  const {
    data: courses,
    isLoading,
    totalPages,
    params,
    setParams,
    refetch,
    deleteCourse,
    publishCourse,
  } = useCourses();

  const [editCourse, setEditCourse] = useState<Course | undefined>();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAdd = () => {
    setEditCourse(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (course: Course) => {
    setEditCourse(course);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: CourseInput) => {
    try {
      if (editCourse) {
        await courseService.update(editCourse._id, data);
        toast.success("Course updated");
      } else {
        await courseService.create(data);
        toast.success("Course created");
      }
      setIsModalOpen(false);
      refetch();
    } catch {
      toast.error("Failed to save course");
      throw new Error("Submit failed");
    }
  };

  return (
    <AppShell title="Courses">
      <Card>
        <CoursePageHeader onAdd={handleAdd} />
        <div className="mb-6">
          <CourseFilters
            search={(params.search as string) ?? ""}
            level={(params.level as string) ?? ""}
            status={(params.status as string) ?? ""}
            onSearchChange={(v) => setParams({ ...params, search: v, page: 1 })}
            onLevelChange={(v) => setParams({ ...params, level: v, page: 1 })}
            onStatusChange={(v) => setParams({ ...params, status: v, page: 1 })}
          />
        </div>
        <CourseGrid
          courses={courses}
          isLoading={isLoading}
          totalPages={totalPages}
          currentPage={(params.page as number) ?? 1}
          onPageChange={(page) => setParams({ ...params, page })}
          onEdit={handleEdit}
          onDelete={deleteCourse}
          onPublish={publishCourse}
        />
      </Card>

      <CourseFormModal
        course={editCourse}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </AppShell>
  );
}
