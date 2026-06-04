export interface UserProfile {
  fullName: string;
  studentNumber: string;
  campus: string;
  email: string;
  interests: string[];
  bio: string;
  password?: string;
  createdAt?: string;
}

export interface Post {
  id: string;
  username: string;
  timestamp: string;
  content: string;
  likes: number;
  liked: boolean;
}

export interface Task {
  id: string;
  title: string;
  category: string;
  status: 'todo' | 'in_progress' | 'complete';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
}

export interface AppState {
  user: UserProfile | null;
  posts: Post[];
  tasks: Task[];
}

export type AppAction =
  | { type: 'REGISTER_USER'; payload: UserProfile }
  | { type: 'LOGIN_USER'; payload: UserProfile }
  | { type: 'LOGOUT_USER' }
  | { type: 'ADD_POST'; payload: Post }
  | { type: 'TOGGLE_LIKE'; payload: string } // post id
  | { type: 'DELETE_POST'; payload: string } // post id
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'TOGGLE_TASK_STATUS'; payload: { id: string; status: 'todo' | 'in_progress' | 'complete' } }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'HYDRATE_STATE'; payload: { user: UserProfile | null; posts: Post[]; tasks: Task[] } };
