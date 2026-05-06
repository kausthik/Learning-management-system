"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Trash2, ToggleLeft, ToggleRight, Search, UserPlus, Shield } from "lucide-react";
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
import { updateUserSchema, type UpdateUserInput } from "@/lib/validations";
import { formatDate, getInitials } from "@/lib/utils";
import type { User } from "@/types";

function RoleBadge({ role }: { role: User["role"] }) {
  const map: Record<User["role"], "info" | "success" | "default"> = {
    admin: "danger" as never,
    instructor: "info",
    student: "default",
  };
  return <Badge variant={map[role]}>{role}</Badge>;
}

interface UserFiltersProps {
  search: string;
  role: string;
  onSearchChange: (v: string) => void;
  onRoleChange: (v: string) => void;
}

export function UserFilters({ search, role, onSearchChange, onRoleChange }: UserFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Input
        placeholder="Search users..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        leftIcon={<Search className="h-4 w-4" />}
        className="sm:max-w-xs"
      />
      <Select
        value={role}
        onChange={(e) => onRoleChange(e.target.value)}
        options={[
          { label: "All roles", value: "" },
          { label: "Admin", value: "admin" },
          { label: "Instructor", value: "instructor" },
          { label: "Student", value: "student" },
        ]}
        className="sm:w-40"
      />
    </div>
  );
}

interface UserFormModalProps {
  user?: User;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UpdateUserInput) => Promise<void>;
}

export function UserFormModal({ user, isOpen, onClose, onSubmit }: UserFormModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<UpdateUserInput>({
    resolver: zodResolver(updateUserSchema),
    defaultValues: user
      ? { name: user.name, email: user.email, role: user.role }
      : undefined,
  });

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={user ? "Edit User" : "Add User"}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="John Doe"
          error={errors.name?.message}
          {...register("name")}
        />
        <Input
          label="Email"
          type="email"
          placeholder="john@example.com"
          error={errors.email?.message}
          {...register("email")}
        />
        <Select
          label="Role"
          options={[
            { label: "Student", value: "student" },
            { label: "Instructor", value: "instructor" },
            { label: "Admin", value: "admin" },
          ]}
          {...register("role")}
        />
        <div className="flex gap-3 justify-end pt-2">
          <Button variant="ghost" type="button" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {user ? "Save Changes" : "Create User"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

interface UserTableProps {
  users: User[];
  isLoading: boolean;
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  onEdit: (user: User) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
  total: number;
}

export function UserTable({
  users,
  isLoading,
  totalPages,
  currentPage,
  onPageChange,
  onEdit,
  onDelete,
  onToggleStatus,
  total,
}: UserTableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  if (isLoading) return <PageLoader />;

  if (users.length === 0)
    return (
      <EmptyState
        icon={<Shield className="h-6 w-6" />}
        title="No users found"
        description="Try adjusting your search or filters"
      />
    );

  return (
    <>
      <div className="text-xs text-slate-400 mb-3">{total} users total</div>
      <div className="overflow-x-auto rounded-xl border border-surface-100">
        <table className="w-full text-sm">
          <thead className="bg-surface-50 border-b border-surface-100">
            <tr>
              {["User", "Email", "Role", "Joined", "Actions"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100 bg-surface-DEFAULT">
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-surface-50 transition-colors group">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                      {getInitials(user.name)}
                    </div>
                    <span className="font-medium text-white">{user.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-400">{user.email}</td>
                <td className="px-4 py-3">
                  <RoleBadge role={user.role} />
                </td>
                <td className="px-4 py-3 text-slate-400 whitespace-nowrap">
                  {formatDate(user.createdAt)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(user)}
                      className="p-1.5 rounded-lg hover:bg-surface-100 text-slate-400 hover:text-white transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => onToggleStatus(user._id)}
                      className="p-1.5 rounded-lg hover:bg-surface-100 text-slate-400 hover:text-amber-400 transition-colors"
                      title="Toggle status"
                    >
                      {true ? (
                        <ToggleRight className="h-3.5 w-3.5" />
                      ) : (
                        <ToggleLeft className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => setDeleteId(user._id)}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) onDelete(deleteId);
          setDeleteId(null);
        }}
        title="Delete User"
        description="This action is permanent. The user's data and enrollments will be lost."
        confirmLabel="Delete User"
      />
    </>
  );
}

export function UserPageHeader({ onAddUser }: { onAddUser: () => void }) {
  return (
    <CardHeader
      title="User Management"
      subtitle="Manage all registered users and their roles"
      action={
        <Button leftIcon={<UserPlus className="h-4 w-4" />} onClick={onAddUser}>
          Add User
        </Button>
      }
    />
  );
}
