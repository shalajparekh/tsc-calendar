"use client";

import React, { useState } from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge, getRegionBadgeVariant } from "@/components/ui/Badge";
import { useCurrentUser } from "@/context/AuthContext";
import { useUsers } from "@/context/UserContext";
import { canAccessAdmin, canManageUsers, getRoleDisplayName } from "@/lib/permissions";
import { mockSquads, getSquadById } from "@/data/mock-squads";
import { Region, Role, User } from "@/types";

export default function AdminPage() {
  const { currentUser } = useCurrentUser();
  const { users, addUser, updateUser, deleteUser } = useUsers();
  const canAccess = canAccessAdmin(currentUser);
  const [filterRegion, setFilterRegion] = useState<Region | "all">("all");
  const [filterRole, setFilterRole] = useState<Role | "all">("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Filter users
  const filteredUsers = users.filter((user) => {
    if (filterRegion !== "all" && user.region !== filterRegion) return false;
    if (filterRole !== "all" && user.role !== filterRole) return false;
    return true;
  });

  const regionOptions = [
    { value: "all", label: "All Regions" },
    { value: "APAC", label: "APAC" },
    { value: "EMEA", label: "EMEA" },
    { value: "AMER", label: "AMER" },
  ];

  const roleOptions = [
    { value: "all", label: "All Roles" },
    { value: "TSE", label: "TSE" },
    { value: "TSM", label: "TSM" },
    { value: "SeniorManager", label: "Senior Manager" },
    { value: "Director", label: "Director" },
    { value: "SeniorDirector", label: "Senior Director" },
  ];

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (user: User) => {
    setSelectedUser(user);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedUser) {
      deleteUser(selectedUser.id);
      setIsDeleteModalOpen(false);
      setSelectedUser(null);
    }
  };

  if (!canAccess) {
    return (
      <div className="min-h-screen bg-background">
        <TopHeader
          title="Admin Panel"
          subtitle="System configuration and user management."
        />
        <div className="p-6">
          <div className="bg-surface rounded-xl border border-border p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center">
              <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">Access Denied</h3>
            <p className="text-text-muted">
              You need TSM or higher role to access the Admin Panel.
            </p>
            <p className="text-sm text-text-muted mt-2">
              Current role: <span className="text-text-secondary">{currentUser.role}</span>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Stats
  const stats = [
    { label: "Total Users", value: users.length },
    { label: "Total Squads", value: mockSquads.length },
    { label: "TSMs", value: users.filter((u) => u.role === "TSM").length },
    { label: "TSEs", value: users.filter((u) => u.role === "TSE").length },
  ];

  return (
    <div className="min-h-screen bg-background">
      <TopHeader
        title="Admin Panel"
        subtitle="System configuration and user management."
      />

      <div className="p-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-surface rounded-xl border border-border p-4">
              <p className="text-xs text-text-muted font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filters and Add Button */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Select
              options={regionOptions}
              value={filterRegion}
              onChange={(value) => setFilterRegion(value as Region | "all")}
            />
            <Select
              options={roleOptions}
              value={filterRole}
              onChange={(value) => setFilterRole(value as Role | "all")}
            />
            <span className="text-sm text-text-muted">
              {filteredUsers.length} users
            </span>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)}>
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add User
          </Button>
        </div>

        {/* Users Table */}
        <div className="bg-surface rounded-xl border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border bg-surface-light">
            <h3 className="font-semibold text-text-primary">User Management</h3>
            <p className="text-sm text-text-muted mt-1">
              Add, edit, or remove team members
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Region
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Squad
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                    Timezone
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-text-muted uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredUsers.map((user) => {
                  const squad = getSquadById(user.squadId);
                  const isCurrentUser = user.id === currentUser.id;

                  return (
                    <tr key={user.id} className={`table-row ${isCurrentUser ? "bg-apac/5" : ""}`}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-apac to-emea flex items-center justify-center text-xs font-bold text-white">
                            {user.avatarInitials}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-text-primary">
                              {user.name}
                              {isCurrentUser && (
                                <span className="ml-2 text-xs text-apac">(You)</span>
                              )}
                            </p>
                            <p className="text-xs text-text-muted">{user.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-sm ${
                          user.role === "TSM" ? "text-apac" :
                          user.role === "TSE" ? "text-text-secondary" :
                          "text-amber-400"
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant={getRegionBadgeVariant(user.region)} size="sm">
                          {user.region}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-text-secondary">
                          {squad?.name || "Unassigned"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-text-muted">
                          {user.timezone.split("/")[1]?.replace("_", " ")}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditUser(user)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteClick(user)}
                            disabled={isCurrentUser}
                            className={isCurrentUser ? "" : "text-red-400 hover:text-red-300 hover:bg-red-500/10"}
                          >
                            Remove
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Configuration Section */}
        <div className="mt-6 grid grid-cols-2 gap-6">
          {/* Role Permissions */}
          <div className="bg-surface rounded-xl border border-border p-5">
            <h3 className="font-semibold text-text-primary mb-4">Role Permissions</h3>
            <div className="space-y-3">
              {(["TSE", "TSM", "SeniorManager", "Director", "SeniorDirector"] as Role[]).map((role) => (
                <div key={role} className="flex items-center justify-between p-3 bg-surface-light rounded-lg">
                  <div>
                    <p className="text-sm font-medium text-text-primary">{role}</p>
                    <p className="text-xs text-text-muted">{getRoleDisplayName(role)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {role !== "TSE" && (
                      <span className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded">
                        Can Edit
                      </span>
                    )}
                    {["TSM", "SeniorManager", "Director", "SeniorDirector"].includes(role) && (
                      <span className="text-xs px-2 py-1 bg-amber-500/10 text-amber-400 rounded">
                        Admin
                      </span>
                    )}
                    {role === "TSE" && (
                      <span className="text-xs px-2 py-1 bg-surface text-text-muted rounded">
                        Read Only
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Info */}
          <div className="bg-surface rounded-xl border border-border p-5">
            <h3 className="font-semibold text-text-primary mb-4">System Information</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-surface-light rounded-lg">
                <span className="text-sm text-text-secondary">Version</span>
                <span className="text-sm text-text-primary font-medium">1.0.0</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-light rounded-lg">
                <span className="text-sm text-text-secondary">Environment</span>
                <span className="text-sm text-green-400 font-medium">Development</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-light rounded-lg">
                <span className="text-sm text-text-secondary">Data Storage</span>
                <span className="text-sm text-text-primary font-medium">In-Memory (Mock)</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-surface-light rounded-lg">
                <span className="text-sm text-text-secondary">Regions Active</span>
                <span className="text-sm text-text-primary font-medium">3 (APAC, EMEA, AMER)</span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <p className="text-sm text-amber-400">
                <strong>Note:</strong> This is a demo application. All data is stored in-memory and will reset on page refresh.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={addUser}
      />

      {/* Edit User Modal */}
      {selectedUser && (
        <EditUserModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedUser(null);
          }}
          onSave={updateUser}
          user={selectedUser}
        />
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedUser(null);
        }}
        title="Remove User"
        size="sm"
        footer={
          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmDelete}>
              Remove User
            </Button>
          </div>
        }
      >
        <div className="text-center py-4">
          <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center">
            <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </div>
          <p className="text-text-primary">
            Are you sure you want to remove <strong>{selectedUser?.name}</strong>?
          </p>
          <p className="text-sm text-text-muted mt-2">
            This action cannot be undone.
          </p>
        </div>
      </Modal>
    </div>
  );
}

// Add User Modal Component
function AddUserModal({
  isOpen,
  onClose,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: Omit<User, "id">) => void;
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "TSE" as Role,
    region: "APAC" as Region,
    squadId: "squad-apac-1",
    timezone: "Asia/Kolkata",
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.email) return;
    
    onSave({
      name: formData.name,
      email: formData.email,
      role: formData.role,
      region: formData.region,
      squadId: formData.squadId,
      timezone: formData.timezone,
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      role: "TSE",
      region: "APAC",
      squadId: "squad-apac-1",
      timezone: "Asia/Kolkata",
    });
    onClose();
  };

  const roleOptions = [
    { value: "TSE", label: "TSE - Technical Support Engineer" },
    { value: "TSM", label: "TSM - Technical Support Manager" },
    { value: "SeniorManager", label: "Senior Manager" },
    { value: "Director", label: "Director" },
    { value: "SeniorDirector", label: "Senior Director" },
  ];

  const regionOptions = [
    { value: "APAC", label: "APAC" },
    { value: "EMEA", label: "EMEA" },
    { value: "AMER", label: "AMER" },
  ];

  const squadOptions = mockSquads.map((squad) => ({
    value: squad.id,
    label: `${squad.region} - ${squad.name}`,
  }));

  const timezoneOptions = [
    { value: "Asia/Kolkata", label: "Asia/Kolkata (IST)" },
    { value: "Asia/Singapore", label: "Asia/Singapore (SGT)" },
    { value: "Asia/Tokyo", label: "Asia/Tokyo (JST)" },
    { value: "Australia/Sydney", label: "Australia/Sydney (AEDT)" },
    { value: "Europe/London", label: "Europe/London (GMT)" },
    { value: "Europe/Paris", label: "Europe/Paris (CET)" },
    { value: "Europe/Berlin", label: "Europe/Berlin (CET)" },
    { value: "America/New_York", label: "America/New_York (EST)" },
    { value: "America/Chicago", label: "America/Chicago (CST)" },
    { value: "America/Los_Angeles", label: "America/Los_Angeles (PST)" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add New User"
      size="md"
      footer={
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add User</Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Input
          label="Full Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., John Smith"
          required
        />

        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="e.g., john.smith@company.com"
          required
        />

        <Select
          label="Role"
          options={roleOptions}
          value={formData.role}
          onChange={(value) => setFormData({ ...formData, role: value as Role })}
        />

        <Select
          label="Region"
          options={regionOptions}
          value={formData.region}
          onChange={(value) => setFormData({ ...formData, region: value as Region })}
        />

        <Select
          label="Squad"
          options={squadOptions}
          value={formData.squadId}
          onChange={(value) => setFormData({ ...formData, squadId: value })}
        />

        <Select
          label="Timezone"
          options={timezoneOptions}
          value={formData.timezone}
          onChange={(value) => setFormData({ ...formData, timezone: value })}
        />
      </div>
    </Modal>
  );
}

// Edit User Modal Component
function EditUserModal({
  isOpen,
  onClose,
  onSave,
  user,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: string, updates: Partial<User>) => void;
  user: User;
}) {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    role: user.role,
    region: user.region,
    squadId: user.squadId,
    timezone: user.timezone,
  });

  React.useEffect(() => {
    setFormData({
      name: user.name,
      email: user.email,
      role: user.role,
      region: user.region,
      squadId: user.squadId,
      timezone: user.timezone,
    });
  }, [user]);

  const handleSubmit = () => {
    onSave(user.id, formData);
    onClose();
  };

  const roleOptions = [
    { value: "TSE", label: "TSE - Technical Support Engineer" },
    { value: "TSM", label: "TSM - Technical Support Manager" },
    { value: "SeniorManager", label: "Senior Manager" },
    { value: "Director", label: "Director" },
    { value: "SeniorDirector", label: "Senior Director" },
  ];

  const regionOptions = [
    { value: "APAC", label: "APAC" },
    { value: "EMEA", label: "EMEA" },
    { value: "AMER", label: "AMER" },
  ];

  const squadOptions = mockSquads.map((squad) => ({
    value: squad.id,
    label: `${squad.region} - ${squad.name}`,
  }));

  const timezoneOptions = [
    { value: "Asia/Kolkata", label: "Asia/Kolkata (IST)" },
    { value: "Asia/Singapore", label: "Asia/Singapore (SGT)" },
    { value: "Asia/Tokyo", label: "Asia/Tokyo (JST)" },
    { value: "Australia/Sydney", label: "Australia/Sydney (AEDT)" },
    { value: "Europe/London", label: "Europe/London (GMT)" },
    { value: "Europe/Paris", label: "Europe/Paris (CET)" },
    { value: "Europe/Berlin", label: "Europe/Berlin (CET)" },
    { value: "America/New_York", label: "America/New_York (EST)" },
    { value: "America/Chicago", label: "America/Chicago (CST)" },
    { value: "America/Los_Angeles", label: "America/Los_Angeles (PST)" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit User"
      size="md"
      footer={
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Save Changes</Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Input
          label="Full Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., John Smith"
          required
        />

        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="e.g., john.smith@company.com"
          required
        />

        <Select
          label="Role"
          options={roleOptions}
          value={formData.role}
          onChange={(value) => setFormData({ ...formData, role: value as Role })}
        />

        <Select
          label="Region"
          options={regionOptions}
          value={formData.region}
          onChange={(value) => setFormData({ ...formData, region: value as Region })}
        />

        <Select
          label="Squad"
          options={squadOptions}
          value={formData.squadId}
          onChange={(value) => setFormData({ ...formData, squadId: value })}
        />

        <Select
          label="Timezone"
          options={timezoneOptions}
          value={formData.timezone}
          onChange={(value) => setFormData({ ...formData, timezone: value })}
        />
      </div>
    </Modal>
  );
}
