"use client";

import React, { useState } from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Select } from "@/components/ui/Select";
import { Badge, getRegionBadgeVariant } from "@/components/ui/Badge";
import { useCurrentUser } from "@/context/AuthContext";
import { canManageSquads } from "@/lib/permissions";
import { mockSquads, getSquadById } from "@/data/mock-squads";
import { useUsers } from "@/context/UserContext";
import { Squad, Region } from "@/types";

export default function TeamsPage() {
  const { currentUser } = useCurrentUser();
  const { users, getUserById, getTSMs } = useUsers();
  const canEdit = canManageSquads(currentUser);
  const [selectedSquad, setSelectedSquad] = useState<Squad | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [filterRegion, setFilterRegion] = useState<Region | "all">("all");

  const filteredSquads = filterRegion === "all"
    ? mockSquads
    : mockSquads.filter((squad) => squad.region === filterRegion);

  const handleEditSquad = (squad: Squad) => {
    setSelectedSquad(squad);
    setIsEditModalOpen(true);
  };

  const regionOptions = [
    { value: "all", label: "All Regions" },
    { value: "APAC", label: "APAC" },
    { value: "EMEA", label: "EMEA" },
    { value: "AMER", label: "AMER" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <TopHeader
        title="Teams & Regions"
        subtitle="Manage squads and team structure across all regions."
      />

      <div className="p-6">
        {/* Filters */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Select
              options={regionOptions}
              value={filterRegion}
              onChange={(value) => setFilterRegion(value as Region | "all")}
            />
            <span className="text-sm text-text-muted">
              {filteredSquads.length} squads
            </span>
          </div>
        </div>

        {/* Teams Table */}
        <div className="bg-surface rounded-xl border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-surface-light">
                <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  Squad Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  Region
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  TSM
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  Senior Manager
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  Director
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-text-muted uppercase tracking-wider">
                  Senior Director
                </th>
                {canEdit && (
                  <th className="px-6 py-4 text-right text-xs font-medium text-text-muted uppercase tracking-wider">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredSquads.map((squad) => {
                const tsm = getUserById(squad.tsmId);
                const seniorManager = getUserById(squad.seniorManagerId);
                const director = getUserById(squad.directorId);
                const seniorDirector = getUserById(squad.seniorDirectorId);

                return (
                  <tr key={squad.id} className="table-row">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-text-primary">
                        {squad.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={getRegionBadgeVariant(squad.region)}>
                        {squad.region}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-apac/20 flex items-center justify-center text-xs font-medium text-apac">
                          {tsm?.avatarInitials || "?"}
                        </div>
                        <span className="text-sm text-text-secondary">
                          {tsm?.name || "Unassigned"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-secondary">
                        {seniorManager?.name || "Unassigned"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-secondary">
                        {director?.name || "Unassigned"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-secondary">
                        {seniorDirector?.name || "Unassigned"}
                      </span>
                    </td>
                    {canEdit && (
                      <td className="px-6 py-4 text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditSquad(squad)}
                        >
                          Edit
                        </Button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Team Members by Region */}
        <div className="mt-8 grid grid-cols-3 gap-6">
          {(["APAC", "EMEA", "AMER"] as Region[]).map((region) => {
            const regionUsers = users.filter((u) => u.region === region);
            const colorMap = {
              APAC: { border: "border-apac/30", bg: "bg-apac/5", accent: "text-apac" },
              EMEA: { border: "border-emea/30", bg: "bg-emea/5", accent: "text-emea" },
              AMER: { border: "border-amer/30", bg: "bg-amer/5", accent: "text-amer" },
            };
            const colors = colorMap[region];

            return (
              <div
                key={region}
                className={`bg-surface rounded-xl border ${colors.border} overflow-hidden`}
              >
                <div className={`px-4 py-3 ${colors.bg} border-b ${colors.border}`}>
                  <h3 className={`font-semibold ${colors.accent}`}>{region} Team</h3>
                  <p className="text-xs text-text-muted">{regionUsers.length} members</p>
                </div>
                <div className="p-4 space-y-2 max-h-64 overflow-y-auto">
                  {regionUsers.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-surface-light"
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-surface-light flex items-center justify-center text-xs font-medium text-text-secondary">
                          {user.avatarInitials}
                        </div>
                        <div>
                          <p className="text-sm text-text-primary">{user.name}</p>
                          <p className="text-xs text-text-muted">{user.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Squad Modal */}
      {selectedSquad && (
        <EditSquadModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setSelectedSquad(null);
          }}
          squad={selectedSquad}
        />
      )}
    </div>
  );
}

// Edit Squad Modal Component
function EditSquadModal({
  isOpen,
  onClose,
  squad,
}: {
  isOpen: boolean;
  onClose: () => void;
  squad: Squad;
}) {
  const { users, getTSMs } = useUsers();
  const [formData, setFormData] = useState({
    tsmId: squad.tsmId,
    seniorManagerId: squad.seniorManagerId,
    directorId: squad.directorId,
    seniorDirectorId: squad.seniorDirectorId,
  });

  const tsmOptions = [
    { value: "", label: "Select TSM" },
    ...getTSMs().map((tsm) => ({
      value: tsm.id,
      label: `${tsm.name} (${tsm.region})`,
    })),
  ];

  const managerOptions = [
    { value: "", label: "Select Manager" },
    ...users
      .filter((u) => ["SeniorManager", "Director", "SeniorDirector"].includes(u.role))
      .map((user) => ({
        value: user.id,
        label: `${user.name} (${user.role})`,
      })),
  ];

  const handleSave = () => {
    // TODO: Implement save logic - update squad in backend
    console.log("Saving squad:", squad.id, formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Edit ${squad.name}`}
      size="md"
      footer={
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="p-3 bg-surface-light rounded-lg">
          <p className="text-sm text-text-muted">Region</p>
          <p className="text-text-primary font-medium">{squad.region}</p>
        </div>

        <Select
          label="Technical Support Manager (TSM)"
          options={tsmOptions}
          value={formData.tsmId}
          onChange={(value) => setFormData({ ...formData, tsmId: value })}
        />

        <Select
          label="Senior Manager"
          options={managerOptions}
          value={formData.seniorManagerId}
          onChange={(value) => setFormData({ ...formData, seniorManagerId: value })}
        />

        <Select
          label="Director"
          options={managerOptions}
          value={formData.directorId}
          onChange={(value) => setFormData({ ...formData, directorId: value })}
        />

        <Select
          label="Senior Director"
          options={managerOptions}
          value={formData.seniorDirectorId}
          onChange={(value) => setFormData({ ...formData, seniorDirectorId: value })}
        />
      </div>
    </Modal>
  );
}

