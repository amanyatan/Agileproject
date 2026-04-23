export type UserRole = 'member' | 'leader';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  created_by: string;
  created_at: string;
}

export interface UserStory {
  id: string;
  project_id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  created_at: string;
}

export interface Task {
  id: string;
  story_id: string;
  title: string;
  description: string;
  assigned_to: string | null;
  status: 'todo' | 'in-progress' | 'done';
  created_at: string;
}
