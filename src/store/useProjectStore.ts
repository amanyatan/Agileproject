import { create } from 'zustand';
import { Project, UserStory, Task } from '@/types';

interface ProjectState {
  projects: Project[];
  selectedProject: Project | null;
  stories: UserStory[];
  tasks: Task[];
  setProjects: (projects: Project[]) => void;
  setSelectedProject: (project: Project | null) => void;
  setStories: (stories: UserStory[]) => void;
  setTasks: (tasks: Task[]) => void;
}

export const useProjectStore = create<ProjectState>((set) => ({
  projects: [],
  selectedProject: null,
  stories: [],
  tasks: [],
  setProjects: (projects) => set({ projects }),
  setSelectedProject: (project) => set({ selectedProject: project }),
  setStories: (stories) => set({ stories }),
  setTasks: (tasks) => set({ tasks }),
}));
