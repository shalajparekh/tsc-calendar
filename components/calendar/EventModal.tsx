"use client";

import React, { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { CalendarEvent, EventType, Region } from "@/types";
import { useCalendar } from "@/context/CalendarContext";
import { useUsers } from "@/context/UserContext";
import { mockSquads } from "@/data/mock-squads";

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  event?: CalendarEvent | null; // For editing existing event
}

interface FormData {
  type: EventType;
  title: string;
  description: string;
  region: Region;
  squadId: string;
  userId: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  fromRegion: Region;
  toRegion: Region;
  tsmInChargeId: string;
}

const initialFormData: FormData = {
  type: "Meeting",
  title: "",
  description: "",
  region: "APAC",
  squadId: "",
  userId: "",
  startDate: "",
  startTime: "09:00",
  endDate: "",
  endTime: "10:00",
  fromRegion: "APAC",
  toRegion: "EMEA",
  tsmInChargeId: "",
};

export function EventModal({ isOpen, onClose, event }: EventModalProps) {
  const { addEvent, updateEvent, deleteEvent } = useCalendar();
  const { users, getTSMs } = useUsers();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isDeleting, setIsDeleting] = useState(false);

  // Initialize form data when editing
  useEffect(() => {
    if (event) {
      const startDate = new Date(event.start);
      const endDate = new Date(event.end);
      setFormData({
        type: event.type,
        title: event.title,
        description: event.description || "",
        region: event.region,
        squadId: event.squadId || "",
        userId: event.userId || "",
        startDate: startDate.toISOString().split("T")[0],
        startTime: startDate.toTimeString().slice(0, 5),
        endDate: endDate.toISOString().split("T")[0],
        endTime: endDate.toTimeString().slice(0, 5),
        fromRegion: event.fromRegion || "APAC",
        toRegion: event.toRegion || "EMEA",
        tsmInChargeId: event.tsmInChargeId || "",
      });
    } else {
      // Set default dates to today
      const today = new Date().toISOString().split("T")[0];
      setFormData({
        ...initialFormData,
        startDate: today,
        endDate: today,
      });
    }
  }, [event, isOpen]);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const startDateTime = new Date(`${formData.startDate}T${formData.startTime}:00`);
    const endDateTime = new Date(`${formData.endDate}T${formData.endTime}:00`);

    const eventData: Omit<CalendarEvent, "id"> = {
      type: formData.type,
      title: formData.title,
      description: formData.description || undefined,
      region: formData.region,
      squadId: formData.squadId || undefined,
      userId: formData.userId || undefined,
      start: startDateTime.toISOString(),
      end: endDateTime.toISOString(),
      fromRegion: formData.type === "Handover" ? formData.fromRegion : undefined,
      toRegion: formData.type === "Handover" ? formData.toRegion : undefined,
      tsmInChargeId: formData.type === "Handover" ? formData.tsmInChargeId : undefined,
    };

    if (event) {
      updateEvent(event.id, eventData);
    } else {
      addEvent(eventData);
    }

    onClose();
  };

  const handleDelete = () => {
    if (event && isDeleting) {
      deleteEvent(event.id);
      onClose();
    } else {
      setIsDeleting(true);
    }
  };

  const eventTypeOptions = [
    { value: "Meeting", label: "Meeting" },
    { value: "Leave", label: "Leave" },
    { value: "Handover", label: "Handover" },
    { value: "Training", label: "Training" },
  ];

  const regionOptions = [
    { value: "APAC", label: "APAC" },
    { value: "EMEA", label: "EMEA" },
    { value: "AMER", label: "AMER" },
  ];

  const squadOptions = [
    { value: "", label: "Select Squad (Optional)" },
    ...mockSquads.map((squad) => ({
      value: squad.id,
      label: `${squad.region} - ${squad.name}`,
    })),
  ];

  const userOptions = [
    { value: "", label: "Select User (Optional)" },
    ...users.map((user) => ({
      value: user.id,
      label: `${user.name} (${user.role})`,
    })),
  ];

  const tsmOptions = [
    { value: "", label: "Select TSM" },
    ...getTSMs().map((tsm) => ({
      value: tsm.id,
      label: `${tsm.name} (${tsm.region})`,
    })),
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={event ? "Edit Event" : "Create Event"}
      size="lg"
      footer={
        <div className="flex items-center justify-between w-full">
          <div>
            {event && (
              <Button
                variant={isDeleting ? "danger" : "ghost"}
                onClick={handleDelete}
              >
                {isDeleting ? "Confirm Delete" : "Delete"}
              </Button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSubmit}>
              {event ? "Save Changes" : "Create Event"}
            </Button>
          </div>
        </div>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Event Type */}
        <Select
          label="Event Type"
          options={eventTypeOptions}
          value={formData.type}
          onChange={(value) => handleChange("type", value)}
        />

        {/* Title */}
        <Input
          label="Title"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="Enter event title"
          required
        />

        {/* Region */}
        <Select
          label="Region"
          options={regionOptions}
          value={formData.region}
          onChange={(value) => handleChange("region", value)}
        />

        {/* Handover-specific fields */}
        {formData.type === "Handover" && (
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="From Region"
              options={regionOptions}
              value={formData.fromRegion}
              onChange={(value) => handleChange("fromRegion", value)}
            />
            <Select
              label="To Region"
              options={regionOptions}
              value={formData.toRegion}
              onChange={(value) => handleChange("toRegion", value)}
            />
            <div className="col-span-2">
              <Select
                label="TSM In Charge"
                options={tsmOptions}
                value={formData.tsmInChargeId}
                onChange={(value) => handleChange("tsmInChargeId", value)}
              />
            </div>
          </div>
        )}

        {/* Squad and User */}
        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Squad"
            options={squadOptions}
            value={formData.squadId}
            onChange={(value) => handleChange("squadId", value)}
          />
          {formData.type === "Leave" && (
            <Select
              label="User on Leave"
              options={userOptions}
              value={formData.userId}
              onChange={(value) => handleChange("userId", value)}
            />
          )}
        </div>

        {/* Date and Time */}
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Start Date"
            type="date"
            value={formData.startDate}
            onChange={(e) => handleChange("startDate", e.target.value)}
            required
          />
          <Input
            label="Start Time"
            type="time"
            value={formData.startTime}
            onChange={(e) => handleChange("startTime", e.target.value)}
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input
            label="End Date"
            type="date"
            value={formData.endDate}
            onChange={(e) => handleChange("endDate", e.target.value)}
            required
          />
          <Input
            label="End Time"
            type="time"
            value={formData.endTime}
            onChange={(e) => handleChange("endTime", e.target.value)}
            required
          />
        </div>

        {/* Description */}
        <Textarea
          label="Description (Optional)"
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Add event description..."
          rows={3}
        />
      </form>
    </Modal>
  );
}

