"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout";
import { Card } from "@/components/ui";
import {
  UserTable,
  UserFilters,
  UserFormModal,
  UserPageHeader,
} from "@/components/users";
import { useUsers } from "@/hooks";
import { userService } from "@/lib/api/services";
import toast from "react-hot-toast";
import type { User } from "@/types";
import type { UpdateUserInput } from "@/lib/validations";

export default function UsersPage() {
  const {
    data: users,
    isLoading,
    total,
    totalPages,
    params,
    setParams,
    refetch,
    deleteUser,
    toggleStatus,
  } = useUsers();

  const [editUser, setEditUser] = useState<User | undefined>();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddUser = () => {
    setEditUser(undefined);
    setIsModalOpen(true);
  };

  const handleEditUser = (user: User) => {
    setEditUser(user);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: UpdateUserInput) => {
    try {
      if (editUser) {
        await userService.update(editUser._id, data);
        toast.success("User updated successfully");
      }
      setIsModalOpen(false);
      refetch();
    } catch {
      toast.error("Failed to save user");
      throw new Error("Submit failed");
    }
  };

  return (
    <AppShell title="Users">
      <Card>
        <UserPageHeader onAddUser={handleAddUser} />
        <div className="mb-4">
          <UserFilters
            search={(params.search as string) ?? ""}
            role={(params.role as string) ?? ""}
            onSearchChange={(v) => setParams({ ...params, search: v, page: 1 })}
            onRoleChange={(v) => setParams({ ...params, role: v, page: 1 })}
          />
        </div>
        <UserTable
          users={users}
          isLoading={isLoading}
          total={total}
          totalPages={totalPages}
          currentPage={(params.page as number) ?? 1}
          onPageChange={(page) => setParams({ ...params, page })}
          onEdit={handleEditUser}
          onDelete={deleteUser}
          onToggleStatus={toggleStatus}
        />
      </Card>

      <UserFormModal
        user={editUser}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </AppShell>
  );
}
