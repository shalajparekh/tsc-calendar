import { User, Role } from "@/types";

// Role hierarchy levels for permission checking
const roleHierarchy: Record<Role, number> = {
  TSE: 1,
  TSM: 2,
  SeniorManager: 3,
  Director: 4,
  SeniorDirector: 5,
};

/**
 * Check if a user can edit calendar events (create, update, delete)
 * Only TSM and above can edit events
 */
export const canEditEvents = (user: User | null): boolean => {
  if (!user) return false;
  return roleHierarchy[user.role] >= roleHierarchy.TSM;
};

/**
 * Check if a user can manage squads (edit squad assignments)
 * Only TSM and above can manage squads
 */
export const canManageSquads = (user: User | null): boolean => {
  if (!user) return false;
  return roleHierarchy[user.role] >= roleHierarchy.TSM;
};

/**
 * Check if a user can manage holidays
 * Only TSM and above can add/edit holidays
 */
export const canManageHolidays = (user: User | null): boolean => {
  if (!user) return false;
  return roleHierarchy[user.role] >= roleHierarchy.TSM;
};

/**
 * Check if a user can access admin panel
 * TSM and above can access admin features
 */
export const canAccessAdmin = (user: User | null): boolean => {
  if (!user) return false;
  return roleHierarchy[user.role] >= roleHierarchy.TSM;
};

/**
 * Check if a user can manage other users
 * Only Director and above can manage users
 */
export const canManageUsers = (user: User | null): boolean => {
  if (!user) return false;
  return roleHierarchy[user.role] >= roleHierarchy.Director;
};

/**
 * Check if user A can edit user B's data
 * A user can edit another user's data if they have a higher role
 */
export const canEditUser = (editor: User | null, target: User): boolean => {
  if (!editor) return false;
  return roleHierarchy[editor.role] > roleHierarchy[target.role];
};

/**
 * Get display name for a role
 */
export const getRoleDisplayName = (role: Role): string => {
  const displayNames: Record<Role, string> = {
    TSE: "Technical Support Engineer",
    TSM: "Technical Support Manager",
    SeniorManager: "Senior Manager",
    Director: "Director",
    SeniorDirector: "Senior Director",
  };
  return displayNames[role];
};

/**
 * Check if a role is a management role
 */
export const isManagementRole = (role: Role): boolean => {
  return roleHierarchy[role] >= roleHierarchy.TSM;
};

