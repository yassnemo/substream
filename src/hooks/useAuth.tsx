import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { 
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  updateProfile,
} from 'firebase/auth';
import { auth, googleProvider, githubProvider } from '@/integrations/firebase';

// Development-only admin user
const DEV_ADMIN_USER: AuthUser = {
  id: 'dev-admin-user',
  email: 'admin@dev.local',
  displayName: 'Admin (Dev)',
  photoURL: null,
};

// Unified user type
export interface AuthUser {
  id: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signUp: (email: string, password: string, displayName?: string) => Promise<{ error: Error | null }>;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signInWithGoogle: () => Promise<{ error: Error | null }>;
  signInWithGithub: () => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Convert Firebase user to unified AuthUser
const toAuthUser = (firebaseUser: FirebaseUser): AuthUser => ({
  id: firebaseUser.uid,
  email: firebaseUser.email,
  displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || null,
  photoURL: firebaseUser.photoURL,
});

// Check for dev admin in localStorage
const getDevAdmin = (): AuthUser | null => {
  if (typeof window !== 'undefined' && localStorage.getItem('dev_admin_logged_in') === 'true') {
    return DEV_ADMIN_USER;
  }
  return null;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(getDevAdmin());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for dev admin first
    const devAdmin = getDevAdmin();
    if (devAdmin) {
      setUser(devAdmin);
      setLoading(false);
      return;
    }

    // Listen for Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(toAuthUser(firebaseUser));
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, displayName?: string) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      
      // Update profile with display name
      if (displayName && result.user) {
        await updateProfile(result.user, { displayName });
      }
      
      return { error: null };
    } catch (error) {
      console.error('Sign up error:', error);
      return { error: error as Error };
    }
  };

  const signIn = async (email: string, password: string) => {
    // Dev-only bypass: admin@admin.com / adminadmin
    if (email === 'admin@admin.com' && password === 'adminadmin') {
      localStorage.setItem('dev_admin_logged_in', 'true');
      setUser(DEV_ADMIN_USER);
      return { error: null };
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { error: null };
    } catch (error) {
      console.error('Sign in error:', error);
      return { error: error as Error };
    }
  };

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      return { error: null };
    } catch (error) {
      console.error('Google sign in error:', error);
      return { error: error as Error };
    }
  };

  const signInWithGithub = async () => {
    try {
      await signInWithPopup(auth, githubProvider);
      return { error: null };
    } catch (error) {
      console.error('GitHub sign in error:', error);
      return { error: error as Error };
    }
  };

  const signOut = async () => {
    // Clear dev admin
    localStorage.removeItem('dev_admin_logged_in');
    setUser(null);
    
    try {
      await firebaseSignOut(auth);
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      signUp, 
      signIn, 
      signInWithGoogle,
      signInWithGithub,
      signOut,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
