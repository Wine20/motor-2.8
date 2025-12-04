export enum AppView {
  HOME = 'HOME',
  DASHBOARD = 'DASHBOARD',
  STEM_SPLITTER = 'STEM_SPLITTER',
  MASTERING = 'MASTERING',
  GENERATOR = 'GENERATOR',
  EFFECTS = 'EFFECTS',
  REPAIR = 'REPAIR',
  PLANS = 'PLANS',
  PROJECTS = 'PROJECTS',
}

export interface AudioFile {
  id: string;
  name: string;
  url: string;
  size: string;
  duration?: string;
  uploadDate: string;
}

export interface StemResult {
  name: string;
  url: string; // Blob URL
  color: string;
}

export enum ProcessingStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export type PresetCategory = 
  | 'Internacional' 
  | 'Brasileiro' 
  | 'Americana' 
  | 'Nigeriana' 
  | 'Portugues' 
  | 'Universal'
  | 'HipHop'
  | 'Electronic'
  | 'Rock'
  | 'Jazz'
  | 'Classical'
  | 'Reggae'
  | 'Acoustic';

export interface MasteringPreset {
  id: string;
  name: string;
  description: string;
  lufs: number;
  category: PresetCategory;
}

export type ProjectType = 'MASTERING' | 'STEMS' | 'EFFECTS' | 'GENERATOR';

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  createdAt: string;
  data: any; // Dynamic payload based on tool
}