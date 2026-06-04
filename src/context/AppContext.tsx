import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { AppState, AppAction, UserProfile, Post, Task } from '../types';

// Helper to format date human-readably
export const formatCurrentDateTime = (): string => {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  };
  return new Date().toLocaleDateString('en-US', options);
};

const initialState: AppState = {
  user: null,
  posts: [
    {
      id: 'p1',
      username: 'Richfield Admin',
      timestamp: 'Jun 4, 2026, 12:30 PM',
      content: 'Welcome to Richfield Connect! The premier academic platform for sharing ideas, collaborating with peers, and building your academic brand. Be sure to check the About page to read our institutional guidelines.',
      likes: 12,
      liked: false,
    },
    {
      id: 'p2',
      username: 'Sarah Naidoo',
      timestamp: 'Jun 4, 2026, 02:45 PM',
      content: 'Is anyone doing Web Technology 512? I am looking for a study partner to collaborate on the final assignment. Let me know in the comments!',
      likes: 4,
      liked: false,
    }
  ],
  tasks: [
    {
      id: 't1',
      title: 'Complete Web Tech 512 Assignment Cover Page',
      category: 'Web Technology 512',
      status: 'complete',
      priority: 'high',
      dueDate: '2026-06-15',
    },
    {
      id: 't2',
      title: 'Implement React Router v6 in Richfield Connect',
      category: 'Web Technology 512',
      status: 'in_progress',
      priority: 'high',
      dueDate: '2026-06-18',
    },
    {
      id: 't3',
      title: 'Review D3 and Recharts data visualization libraries',
      category: 'Information Systems',
      status: 'todo',
      priority: 'medium',
      dueDate: '2026-06-25',
    }
  ],
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'REGISTER_USER': {
      const newState = {
        ...state,
        user: action.payload,
      };
      
      // Store current active session
      localStorage.setItem('richfield_user', JSON.stringify(action.payload));
      
      // Store into overall registered accounts index in localStorage for future logins
      try {
        const storedAccounts = localStorage.getItem('richfield_accounts');
        const accounts: UserProfile[] = storedAccounts ? JSON.parse(storedAccounts) : [];
        const exists = accounts.some(acc => acc.studentNumber === action.payload.studentNumber);
        if (!exists) {
          accounts.push(action.payload);
          localStorage.setItem('richfield_accounts', JSON.stringify(accounts));
        }
      } catch (err) {
        console.error('Failed to update accounts registry:', err);
      }
      
      return newState;
    }
    case 'LOGIN_USER': {
      const newState = {
        ...state,
        user: action.payload,
      };
      localStorage.setItem('richfield_user', JSON.stringify(action.payload));
      return newState;
    }
    case 'LOGOUT_USER': {
      const newState = {
        ...state,
        user: null,
      };
      localStorage.removeItem('richfield_user');
      return newState;
    }
    case 'ADD_POST': {
      const updatedPosts = [action.payload, ...state.posts];
      const newState = {
        ...state,
        posts: updatedPosts,
      };
      localStorage.setItem('richfield_posts', JSON.stringify(updatedPosts));
      return newState;
    }
    case 'TOGGLE_LIKE': {
      const updatedPosts = state.posts.map((post) => {
        if (post.id === action.payload) {
          const isLiked = !post.liked;
          return {
            ...post,
            liked: isLiked,
            likes: isLiked ? post.likes + 1 : post.likes - 1,
          };
        }
        return post;
      });
      const newState = {
        ...state,
        posts: updatedPosts,
      };
      localStorage.setItem('richfield_posts', JSON.stringify(updatedPosts));
      return newState;
    }
    case 'DELETE_POST': {
      const updatedPosts = state.posts.filter((post) => post.id !== action.payload);
      const newState = {
        ...state,
        posts: updatedPosts,
      };
      localStorage.setItem('richfield_posts', JSON.stringify(updatedPosts));
      return newState;
    }
    case 'ADD_TASK': {
      const updatedTasks = [action.payload, ...state.tasks];
      const newState = {
        ...state,
        tasks: updatedTasks,
      };
      localStorage.setItem('richfield_tasks', JSON.stringify(updatedTasks));
      return newState;
    }
    case 'TOGGLE_TASK_STATUS': {
      const updatedTasks = state.tasks.map((task) => {
        if (task.id === action.payload.id) {
          return {
            ...task,
            status: action.payload.status,
          };
        }
        return task;
      });
      const newState = {
        ...state,
        tasks: updatedTasks,
      };
      localStorage.setItem('richfield_tasks', JSON.stringify(updatedTasks));
      return newState;
    }
    case 'DELETE_TASK': {
      const updatedTasks = state.tasks.filter((task) => task.id !== action.payload);
      const newState = {
        ...state,
        tasks: updatedTasks,
      };
      localStorage.setItem('richfield_tasks', JSON.stringify(updatedTasks));
      return newState;
    }
    case 'HYDRATE_STATE': {
      return {
        ...state,
        user: action.payload.user,
        posts: action.payload.posts.length > 0 ? action.payload.posts : state.posts,
        tasks: action.payload.tasks.length > 0 ? action.payload.tasks : state.tasks,
      };
    }
    default:
      return state;
  }
}

interface AppContextProps {
  state: AppState;
  registerUser: (profile: UserProfile) => void;
  loginUser: (profile: UserProfile) => void;
  logoutUser: () => void;
  addPost: (content: string) => void;
  toggleLike: (id: string) => void;
  deletePost: (id: string) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  toggleTaskStatus: (id: string, status: 'todo' | 'in_progress' | 'complete') => void;
  deleteTask: (id: string) => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('richfield_user');
      const storedPosts = localStorage.getItem('richfield_posts');
      const storedTasks = localStorage.getItem('richfield_tasks');

      const user: UserProfile | null = storedUser ? JSON.parse(storedUser) : null;
      const posts: Post[] = storedPosts ? JSON.parse(storedPosts) : [];
      const tasks: Task[] = storedTasks ? JSON.parse(storedTasks) : [];

      dispatch({
        type: 'HYDRATE_STATE',
        payload: { user, posts, tasks },
      });
    } catch (e) {
      console.error('Error hydrating state from localStorage:', e);
    }
  }, []);

  // Quick helper triggers
  const registerUser = (profile: UserProfile) => {
    dispatch({ type: 'REGISTER_USER', payload: profile });
  };

  const loginUser = (profile: UserProfile) => {
    dispatch({ type: 'LOGIN_USER', payload: profile });
  };

  const logoutUser = () => {
    dispatch({ type: 'LOGOUT_USER' });
  };

  const addPost = (content: string) => {
    const username = state.user ? state.user.fullName : 'Anonymous Student';
    const newPost: Post = {
      id: `post_${Date.now()}`,
      username,
      timestamp: formatCurrentDateTime(),
      content,
      likes: 0,
      liked: false,
    };
    dispatch({ type: 'ADD_POST', payload: newPost });
  };

  const toggleLike = (id: string) => {
    dispatch({ type: 'TOGGLE_LIKE', payload: id });
  };

  const deletePost = (id: string) => {
    dispatch({ type: 'DELETE_POST', payload: id });
  };

  const addTask = (taskInput: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...taskInput,
      id: `task_${Date.now()}`,
    };
    dispatch({ type: 'ADD_TASK', payload: newTask });
  };

  const toggleTaskStatus = (id: string, status: 'todo' | 'in_progress' | 'complete') => {
    dispatch({ type: 'TOGGLE_TASK_STATUS', payload: { id, status } });
  };

  const deleteTask = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  return (
    <AppContext.Provider
      value={{
        state,
        registerUser,
        loginUser,
        logoutUser,
        addPost,
        toggleLike,
        deletePost,
        addTask,
        toggleTaskStatus,
        deleteTask,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
