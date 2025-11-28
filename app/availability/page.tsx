"use client";

import React, { useState, useMemo } from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge, getRegionBadgeVariant } from "@/components/ui/Badge";
import { useCurrentUser } from "@/context/AuthContext";
import { useShifts } from "@/context/ShiftContext";
import { canEditEvents } from "@/lib/permissions";
import { useUsers } from "@/context/UserContext";
import { shiftTimings } from "@/data/mock-shifts";
import { Region, ShiftType, User, LeaveRecord } from "@/types";
import { format, addDays, startOfWeek } from "date-fns";

const shiftColors: Record<ShiftType, { bg: string; text: string; border: string }> = {
  Early: { bg: "bg-amber-500/10", text: "text-amber-400", border: "border-amber-500/30" },
  Mid: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/30" },
  Late: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/30" },
};

export default function AvailabilityPage() {
  const { currentUser } = useCurrentUser();
  const { users, getUserById } = useUsers();
  const {
    shifts,
    leaves,
    addShift,
    deleteShift,
    addLeave,
    updateLeave,
    getUserShiftForDate,
    isUserOnLeave,
    getAvailableUsers,
  } = useShifts();

  const canEdit = canEditEvents(currentUser);
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const [selectedRegion, setSelectedRegion] = useState<Region | "all">("all");
  const [selectedShift, setSelectedShift] = useState<ShiftType | "all">("all");
  const [isShiftModalOpen, setIsShiftModalOpen] = useState(false);
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Get week dates
  const weekDates = useMemo(() => {
    const start = startOfWeek(new Date(selectedDate), { weekStartsOn: 1 });
    return Array.from({ length: 7 }, (_, i) => {
      const date = addDays(start, i);
      return {
        date: format(date, "yyyy-MM-dd"),
        day: format(date, "EEE"),
        dayNum: format(date, "d"),
        month: format(date, "MMM"),
        isToday: format(date, "yyyy-MM-dd") === format(new Date(), "yyyy-MM-dd"),
      };
    });
  }, [selectedDate]);

  // Get TSMs and TSEs
  const eligibleUsers = useMemo(() => {
    return users.filter(
      (user) =>
        (user.role === "TSM" || user.role === "TSE") &&
        (selectedRegion === "all" || user.region === selectedRegion)
    );
  }, [selectedRegion, users]);

  // Get availability summary for selected date
  const availabilitySummary = useMemo(() => {
    const regions: Region[] = ["APAC", "EMEA", "AMER"];
    return regions.map((region) => {
      const { available, onLeave } = getAvailableUsers(
        selectedDate,
        region,
        selectedShift === "all" ? undefined : selectedShift,
        users
      );
      return { region, available: available.length, onLeave: onLeave.length };
    });
  }, [selectedDate, selectedShift, getAvailableUsers, users]);

  const regionOptions = [
    { value: "all", label: "All Regions" },
    { value: "APAC", label: "APAC" },
    { value: "EMEA", label: "EMEA" },
    { value: "AMER", label: "AMER" },
  ];

  const shiftOptions = [
    { value: "all", label: "All Shifts" },
    { value: "Early", label: "Early Shift" },
    { value: "Mid", label: "Mid Shift" },
    { value: "Late", label: "Late Shift" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <TopHeader
        title="Availability"
        subtitle="View team availability, manage shifts and leaves across all regions."
      />

      <div className="p-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-surface rounded-xl border border-border p-4">
            <p className="text-xs text-text-muted font-medium">Selected Date</p>
            <p className="text-xl font-bold text-text-primary mt-1">
              {format(new Date(selectedDate), "MMM d, yyyy")}
            </p>
          </div>
          {availabilitySummary.map(({ region, available, onLeave }) => {
            const colors = {
              APAC: "text-apac",
              EMEA: "text-emea",
              AMER: "text-amer",
            };
            return (
              <div key={region} className="bg-surface rounded-xl border border-border p-4">
                <p className="text-xs text-text-muted font-medium">{region}</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className={`text-xl font-bold ${colors[region]}`}>{available}</span>
                  <span className="text-sm text-text-muted">available</span>
                  {onLeave > 0 && (
                    <span className="text-sm text-red-400">({onLeave} on leave)</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Filters and Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-44"
            />
            <Select
              options={regionOptions}
              value={selectedRegion}
              onChange={(value) => setSelectedRegion(value as Region | "all")}
            />
            <Select
              options={shiftOptions}
              value={selectedShift}
              onChange={(value) => setSelectedShift(value as ShiftType | "all")}
            />
          </div>
          {canEdit && (
            <div className="flex items-center gap-3">
              <Button variant="secondary" onClick={() => setIsLeaveModalOpen(true)}>
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Add Leave
              </Button>
              <Button onClick={() => setIsShiftModalOpen(true)}>
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Assign Shift
              </Button>
            </div>
          )}
        </div>

        {/* Week View Grid */}
        <div className="bg-surface rounded-xl border border-border overflow-hidden mb-6">
          <div className="px-6 py-4 border-b border-border bg-surface-light">
            <h3 className="font-semibold text-text-primary">Weekly Schedule</h3>
            <p className="text-sm text-text-muted mt-1">
              View shifts and availability for the week
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium text-text-muted uppercase tracking-wider w-48">
                    Team Member
                  </th>
                  {weekDates.map((day) => (
                    <th
                      key={day.date}
                      className={`px-2 py-3 text-center text-xs font-medium uppercase tracking-wider min-w-[100px] ${
                        day.isToday ? "bg-apac/10 text-apac" : "text-text-muted"
                      }`}
                    >
                      <div>{day.day}</div>
                      <div className="text-lg font-semibold">{day.dayNum}</div>
                      <div className="text-[10px]">{day.month}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {eligibleUsers.map((user) => (
                  <tr key={user.id} className="table-row">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-apac to-emea flex items-center justify-center text-xs font-bold text-white">
                          {user.avatarInitials}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-text-primary">{user.name}</p>
                          <div className="flex items-center gap-2">
                            <Badge variant={getRegionBadgeVariant(user.region)} size="sm">
                              {user.region}
                            </Badge>
                            <span className="text-xs text-text-muted">{user.role}</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    {weekDates.map((day) => {
                      const shift = getUserShiftForDate(user.id, day.date);
                      const leave = isUserOnLeave(user.id, day.date);
                      const colors = shift ? shiftColors[shift.shift] : null;

                      return (
                        <td
                          key={day.date}
                          className={`px-2 py-2 text-center ${
                            day.isToday ? "bg-apac/5" : ""
                          }`}
                        >
                          {leave ? (
                            <div className="px-2 py-1 bg-red-500/10 border border-red-500/30 rounded text-xs text-red-400">
                              {leave.type}
                            </div>
                          ) : shift ? (
                            <div
                              className={`px-2 py-1 ${colors?.bg} border ${colors?.border} rounded text-xs ${colors?.text} cursor-pointer hover:opacity-80`}
                              onClick={() => {
                                if (canEdit) {
                                  setSelectedUser(user);
                                  setIsShiftModalOpen(true);
                                }
                              }}
                            >
                              {shift.shift}
                            </div>
                          ) : (
                            <div
                              className="px-2 py-1 bg-surface-light rounded text-xs text-text-muted cursor-pointer hover:bg-surface-lighter"
                              onClick={() => {
                                if (canEdit) {
                                  setSelectedUser(user);
                                  setIsShiftModalOpen(true);
                                }
                              }}
                            >
                              —
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shift Legend */}
        <div className="bg-surface rounded-xl border border-border p-4">
          <h4 className="text-sm font-medium text-text-primary mb-3">Shift Legend</h4>
          <div className="flex items-center gap-6">
            {(["Early", "Mid", "Late"] as ShiftType[]).map((shift) => {
              const colors = shiftColors[shift];
              const timing = shiftTimings.APAC.find((t) => t.type === shift);
              return (
                <div key={shift} className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 ${colors.bg} border ${colors.border} rounded text-sm ${colors.text}`}
                  >
                    {shift}
                  </span>
                  <span className="text-xs text-text-muted">
                    {timing?.startTime} - {timing?.endTime}
                  </span>
                </div>
              );
            })}
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-red-500/10 border border-red-500/30 rounded text-sm text-red-400">
                Leave
              </span>
              <span className="text-xs text-text-muted">On leave</span>
            </div>
          </div>
        </div>

        {/* Current Leaves Section */}
        <div className="mt-6 bg-surface rounded-xl border border-border overflow-hidden">
          <div className="px-6 py-4 border-b border-border bg-surface-light flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-text-primary">Upcoming Leaves</h3>
              <p className="text-sm text-text-muted mt-1">
                Approved leaves for the team
              </p>
            </div>
          </div>

          <div className="divide-y divide-border">
            {leaves
              .filter((l) => l.status === "Approved" && l.endDate >= new Date().toISOString().split("T")[0])
              .sort((a, b) => a.startDate.localeCompare(b.startDate))
              .slice(0, 10)
              .map((leave) => {
                const user = getUserById(leave.userId);
                if (!user) return null;

                return (
                  <div key={leave.id} className="px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-sm font-bold text-red-400">
                        {user.avatarInitials}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{user.name}</p>
                        <p className="text-xs text-text-muted">
                          {user.role} · {user.region}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-text-primary">
                        {format(new Date(leave.startDate), "MMM d")}
                        {leave.startDate !== leave.endDate && (
                          <> - {format(new Date(leave.endDate), "MMM d")}</>
                        )}
                      </p>
                      <p className="text-xs text-text-muted">{leave.type}</p>
                    </div>
                    <Badge
                      variant={
                        leave.status === "Approved"
                          ? "apac"
                          : leave.status === "Pending"
                          ? "emea"
                          : "amer"
                      }
                      size="sm"
                    >
                      {leave.status}
                    </Badge>
                  </div>
                );
              })}
            {leaves.filter(
              (l) => l.status === "Approved" && l.endDate >= new Date().toISOString().split("T")[0]
            ).length === 0 && (
              <div className="px-6 py-8 text-center text-text-muted">
                No upcoming leaves scheduled
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Assign Shift Modal */}
      <AssignShiftModal
        isOpen={isShiftModalOpen}
        onClose={() => {
          setIsShiftModalOpen(false);
          setSelectedUser(null);
        }}
        onSave={addShift}
        selectedUser={selectedUser}
        selectedDate={selectedDate}
      />

      {/* Add Leave Modal */}
      <AddLeaveModal
        isOpen={isLeaveModalOpen}
        onClose={() => setIsLeaveModalOpen(false)}
        onSave={addLeave}
      />
    </div>
  );
}

// Assign Shift Modal Component
function AssignShiftModal({
  isOpen,
  onClose,
  onSave,
  selectedUser,
  selectedDate,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (shift: Omit<import("@/types").UserShift, "id">) => void;
  selectedUser: User | null;
  selectedDate: string;
}) {
  const { users } = useUsers();
  const [formData, setFormData] = useState({
    userId: "",
    date: selectedDate,
    shift: "Mid" as ShiftType,
    region: "APAC" as Region,
  });

  React.useEffect(() => {
    if (selectedUser) {
      setFormData((prev) => ({
        ...prev,
        userId: selectedUser.id,
        region: selectedUser.region,
      }));
    }
    setFormData((prev) => ({ ...prev, date: selectedDate }));
  }, [selectedUser, selectedDate]);

  const handleSubmit = () => {
    if (!formData.userId || !formData.date) return;
    onSave({
      userId: formData.userId,
      date: formData.date,
      shift: formData.shift,
      region: formData.region,
    });
    onClose();
  };

  const eligibleUsers = users.filter(
    (user) => user.role === "TSM" || user.role === "TSE"
  );

  const userOptions = [
    { value: "", label: "Select User" },
    ...eligibleUsers.map((user) => ({
      value: user.id,
      label: `${user.name} (${user.role} - ${user.region})`,
    })),
  ];

  const shiftOptions = [
    { value: "Early", label: "Early Shift" },
    { value: "Mid", label: "Mid Shift" },
    { value: "Late", label: "Late Shift" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Assign Shift"
      size="md"
      footer={
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Assign Shift</Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Select
          label="Team Member"
          options={userOptions}
          value={formData.userId}
          onChange={(value) => {
            const user = eligibleUsers.find((u) => u.id === value);
            setFormData({
              ...formData,
              userId: value,
              region: user?.region || formData.region,
            });
          }}
        />

        <Input
          label="Date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
        />

        <Select
          label="Shift"
          options={shiftOptions}
          value={formData.shift}
          onChange={(value) => setFormData({ ...formData, shift: value as ShiftType })}
        />

        {/* Shift timing info */}
        <div className="p-3 bg-surface-light rounded-lg">
          <p className="text-xs text-text-muted mb-2">Shift Timing</p>
          <div className="flex items-center gap-4">
            {shiftTimings[formData.region]?.map((timing) => (
              <div
                key={timing.type}
                className={`text-xs ${
                  timing.type === formData.shift ? "text-apac font-medium" : "text-text-muted"
                }`}
              >
                {timing.type}: {timing.startTime} - {timing.endTime}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}

// Add Leave Modal Component
function AddLeaveModal({
  isOpen,
  onClose,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (leave: Omit<LeaveRecord, "id">) => void;
}) {
  const { currentUser } = useCurrentUser();
  const { users } = useUsers();
  const [formData, setFormData] = useState({
    userId: "",
    startDate: new Date().toISOString().split("T")[0],
    endDate: new Date().toISOString().split("T")[0],
    type: "Annual" as LeaveRecord["type"],
    reason: "",
  });

  const handleSubmit = () => {
    if (!formData.userId || !formData.startDate || !formData.endDate) return;
    onSave({
      userId: formData.userId,
      startDate: formData.startDate,
      endDate: formData.endDate,
      type: formData.type,
      status: "Approved", // Auto-approve for demo
      reason: formData.reason,
      approvedBy: currentUser.id,
    });
    setFormData({
      userId: "",
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
      type: "Annual",
      reason: "",
    });
    onClose();
  };

  const eligibleUsers = users.filter(
    (user) => user.role === "TSM" || user.role === "TSE"
  );

  const userOptions = [
    { value: "", label: "Select User" },
    ...eligibleUsers.map((user) => ({
      value: user.id,
      label: `${user.name} (${user.role} - ${user.region})`,
    })),
  ];

  const leaveTypeOptions = [
    { value: "Annual", label: "Annual Leave" },
    { value: "Sick", label: "Sick Leave" },
    { value: "PTO", label: "PTO" },
    { value: "Emergency", label: "Emergency" },
    { value: "Other", label: "Other" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Leave"
      size="md"
      footer={
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Leave</Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Select
          label="Team Member"
          options={userOptions}
          value={formData.userId}
          onChange={(value) => setFormData({ ...formData, userId: value })}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Start Date"
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
          />
          <Input
            label="End Date"
            type="date"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
          />
        </div>

        <Select
          label="Leave Type"
          options={leaveTypeOptions}
          value={formData.type}
          onChange={(value) =>
            setFormData({ ...formData, type: value as LeaveRecord["type"] })
          }
        />

        <Input
          label="Reason (Optional)"
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          placeholder="Brief reason for leave"
        />
      </div>
    </Modal>
  );
}

