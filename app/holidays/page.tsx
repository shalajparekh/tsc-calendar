"use client";

import React, { useState } from "react";
import { TopHeader } from "@/components/layout/TopHeader";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Badge, getRegionBadgeVariant } from "@/components/ui/Badge";
import { useCurrentUser } from "@/context/AuthContext";
import { useHolidays } from "@/context/HolidayContext";
import { canManageHolidays } from "@/lib/permissions";
import { Region, Holiday } from "@/types";

export default function HolidaysPage() {
  const { currentUser } = useCurrentUser();
  const { holidays, addHoliday, getHolidaysByRegion } = useHolidays();
  const canEdit = canManageHolidays(currentUser);
  const [activeTab, setActiveTab] = useState<Region>("APAC");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const tabs: Region[] = ["APAC", "EMEA", "AMER"];
  const regionHolidays = getHolidaysByRegion(activeTab);

  const colorMap: Record<Region, { bg: string; border: string; text: string }> = {
    APAC: { bg: "bg-apac/10", border: "border-apac/30", text: "text-apac" },
    EMEA: { bg: "bg-emea/10", border: "border-emea/30", text: "text-emea" },
    AMER: { bg: "bg-amer/10", border: "border-amer/30", text: "text-amer" },
  };

  const formatHolidayDate = (dateStr: string): string => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const isUpcoming = (dateStr: string): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const holidayDate = new Date(dateStr);
    return holidayDate >= today;
  };

  return (
    <div className="min-h-screen bg-background">
      <TopHeader
        title="Holidays"
        subtitle="Regional holidays and observances for all teams."
      />

      <div className="p-6">
        {/* Region Tabs */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center bg-surface rounded-lg p-1 border border-border">
            {tabs.map((tab) => {
              const colors = colorMap[tab];
              const count = getHolidaysByRegion(tab).length;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
                    activeTab === tab
                      ? `${colors.bg} ${colors.text}`
                      : "text-text-muted hover:text-text-secondary"
                  }`}
                >
                  <span className="font-medium">{tab}</span>
                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                    activeTab === tab ? colors.bg : "bg-surface-light"
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {canEdit && (
            <Button onClick={() => setIsAddModalOpen(true)}>
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Holiday
            </Button>
          )}
        </div>

        {/* Holidays List */}
        <div className="bg-surface rounded-xl border border-border overflow-hidden">
          <div className={`px-6 py-4 ${colorMap[activeTab].bg} border-b ${colorMap[activeTab].border}`}>
            <h3 className={`font-semibold ${colorMap[activeTab].text}`}>
              {activeTab} Holidays
            </h3>
            <p className="text-sm text-text-muted mt-1">
              {regionHolidays.length} holidays for this region
            </p>
          </div>

          {regionHolidays.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-text-muted">No holidays added for this region</p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {regionHolidays.map((holiday) => {
                const upcoming = isUpcoming(holiday.date);
                return (
                  <div
                    key={holiday.id}
                    className={`px-6 py-4 flex items-center justify-between ${
                      upcoming ? "" : "opacity-60"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg ${colorMap[activeTab].bg} flex flex-col items-center justify-center`}>
                        <span className={`text-xs font-medium ${colorMap[activeTab].text}`}>
                          {new Date(holiday.date).toLocaleDateString("en-US", { month: "short" })}
                        </span>
                        <span className={`text-lg font-bold ${colorMap[activeTab].text}`}>
                          {new Date(holiday.date).getDate()}
                        </span>
                      </div>
                      <div>
                        <p className="text-text-primary font-medium">{holiday.name}</p>
                        <p className="text-sm text-text-muted">
                          {formatHolidayDate(holiday.date)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {holiday.isOptional && (
                        <span className="text-xs px-2 py-1 bg-surface-light rounded text-text-muted">
                          Optional
                        </span>
                      )}
                      {upcoming && (
                        <span className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded">
                          Upcoming
                        </span>
                      )}
                      <Badge variant={getRegionBadgeVariant(holiday.region)} size="sm">
                        {holiday.region}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Summary Cards */}
        <div className="mt-6 grid grid-cols-3 gap-6">
          {tabs.map((region) => {
            const regionHolidaysAll = getHolidaysByRegion(region);
            const upcomingCount = regionHolidaysAll.filter((h) => isUpcoming(h.date)).length;
            const colors = colorMap[region];

            return (
              <div
                key={region}
                className={`p-5 rounded-xl border ${colors.border} ${colors.bg}`}
              >
                <h4 className={`font-semibold ${colors.text}`}>{region}</h4>
                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Total Holidays</span>
                    <span className="text-sm font-medium text-text-primary">{regionHolidaysAll.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Upcoming</span>
                    <span className="text-sm font-medium text-green-400">{upcomingCount}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">Past</span>
                    <span className="text-sm font-medium text-text-muted">
                      {regionHolidaysAll.length - upcomingCount}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Holiday Modal */}
      <AddHolidayModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addHoliday}
        defaultRegion={activeTab}
      />
    </div>
  );
}

// Add Holiday Modal Component
function AddHolidayModal({
  isOpen,
  onClose,
  onAdd,
  defaultRegion,
}: {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (holiday: Omit<Holiday, "id">) => void;
  defaultRegion: Region;
}) {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    region: defaultRegion,
    isOptional: false,
  });

  const handleSubmit = () => {
    if (!formData.name || !formData.date) return;

    onAdd({
      name: formData.name,
      date: formData.date,
      region: formData.region as Region,
      isOptional: formData.isOptional,
    });

    setFormData({ name: "", date: "", region: defaultRegion, isOptional: false });
    onClose();
  };

  const regionOptions = [
    { value: "APAC", label: "APAC" },
    { value: "EMEA", label: "EMEA" },
    { value: "AMER", label: "AMER" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Add Holiday"
      size="md"
      footer={
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>Add Holiday</Button>
        </div>
      }
    >
      <div className="space-y-4">
        <Input
          label="Holiday Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="e.g., Independence Day"
          required
        />

        <Input
          label="Date"
          type="date"
          value={formData.date}
          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
          required
        />

        <Select
          label="Region"
          options={regionOptions}
          value={formData.region}
          onChange={(value) => setFormData({ ...formData, region: value as Region })}
        />

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="isOptional"
            checked={formData.isOptional}
            onChange={(e) => setFormData({ ...formData, isOptional: e.target.checked })}
            className="w-4 h-4 rounded border-border bg-surface-light text-apac focus:ring-apac/50"
          />
          <label htmlFor="isOptional" className="text-sm text-text-secondary">
            This is an optional holiday
          </label>
        </div>
      </div>
    </Modal>
  );
}

