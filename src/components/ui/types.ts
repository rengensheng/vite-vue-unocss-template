/**
 * Shared types for UI components
 */

export type Size = "sm" | "md" | "lg";

export type Variant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "success"
  | "warning";

export type InputVariant = "default" | "filled" | "underline";

export interface SelectOption {
  value: string | number | boolean | Record<string, any> | undefined;
  label: string;
  disabled?: boolean;
  description?: string;
  icon?: string;
}

export interface TabItem {
  id: string;
  label: string;
  disabled?: boolean;
  icon?: string;
}

export interface DisclosureItem {
  id: string;
  title: string;
  content?: string;
  defaultOpen?: boolean;
}

export type Placement =
  | "top"
  | "top-start"
  | "top-end"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "left"
  | "left-start"
  | "left-end"
  | "right"
  | "right-start"
  | "right-end";

export interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
  shortcut?: string;
  onClick?: () => void;
}
