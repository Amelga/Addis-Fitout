
export enum ProjectStatus {
  DRAFT = 'draft',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  ARCHIVED = 'archived'
}

export enum UserRole {
  ADMIN = 'admin',
  ARCHITECT = 'architect',
  DEVELOPER = 'developer',
  VIEWER = 'viewer'
}

export interface Project {
  id: string;
  name: string;
  description: string;
  projectType: string;
  status: ProjectStatus;
  createdAt: string;
  updatedAt: string;
  thumbnail: string;
}

export interface Material {
  id: string;
  name: string;
  category: string;
  manufacturer: string;
  unitCost: number;
  currency: string;
  imageUrl: string;
}

export interface CostItem {
  id: string;
  category: string;
  description: string;
  unit: string;
  quantity: number;
  unitCost: number;
  totalCost: number;
}
