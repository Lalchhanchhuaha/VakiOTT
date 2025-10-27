import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfile: (data: any) => Promise<void>;
  checkEmailExists: (email: string) => Promise<boolean>;
  migrateUserToFirestore: () => Promise<void>;
  user: {
    email: string;
    name: string;
    uid: string;
  } | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ email: string; name: string; uid: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (firebaseUser: FirebaseAuthTypes.User | null) => {
      if (firebaseUser) {
        try {
          // Try to get user data from Firestore first
          const userDoc = await firestore().collection('users').doc(firebaseUser.uid).get();
          
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              email: userData?.email || firebaseUser.email || '',
              name: userData?.fullName || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || '',
              uid: firebaseUser.uid,
            });
          } else {
            // Fallback to Firebase Auth data if Firestore document doesn't exist
            setUser({
              email: firebaseUser.email || '',
              name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || '',
              uid: firebaseUser.uid,
            });
          }
        } catch (error) {
          console.error('Error fetching user data from Firestore:', error);
          // Fallback to Firebase Auth data
          setUser({
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || '',
            uid: firebaseUser.uid,
          });
        }
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    try {
      // First, authenticate with Firebase Auth
      const userCredential = await auth().signInWithEmailAndPassword(email, password);
      const user = userCredential.user;
      
      // Then, verify the user exists in Firestore
      const userDoc = await firestore().collection('users').doc(user.uid).get();
      
      if (!userDoc.exists()) {
        // If user doesn't exist in Firestore, sign them out and throw error
        await auth().signOut();
        throw new Error('User account not found. Please sign up first.');
      }
      
      // Check if user account is active
      const userData = userDoc.data();
      if (userData && userData.isActive === false) {
        await auth().signOut();
        throw new Error('Your account has been deactivated. Please contact support.');
      }
      
    } catch (error: any) {
      // If it's a Firebase Auth error, use the specific error message
      if (error.code && error.code.startsWith('auth/')) {
        throw new Error(getFirebaseErrorMessage(error.code));
      }
      // Otherwise, use the custom error message
      throw new Error(error.message || 'Login failed. Please try again.');
    }
  };

  const signup = async (email: string, password: string, fullName: string): Promise<void> => {
    try {
      // First check if email already exists in Firestore
      const emailExists = await checkEmailExists(email);
      if (emailExists) {
        throw new Error('An account with this email already exists. Please use a different email or try logging in.');
      }

      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      const user = userCredential.user;
      
      // Update Firebase Auth profile
      await user.updateProfile({
        displayName: fullName,
      });

      // Store user data in Firestore
      await firestore().collection('users').doc(user.uid).set({
        email: email,
        fullName: fullName,
        displayName: fullName,
        uid: user.uid,
        createdAt: firestore.FieldValue.serverTimestamp(),
        updatedAt: firestore.FieldValue.serverTimestamp(),
        isActive: true,
        preferences: {
          notifications: true,
          darkMode: true,
        },
        profile: {
          avatar: null,
          bio: '',
          location: '',
        }
      });
    } catch (error: any) {
      // If it's a Firebase Auth error, use the specific error message
      if (error.code && error.code.startsWith('auth/')) {
        throw new Error(getFirebaseErrorMessage(error.code));
      }
      // Otherwise, use the custom error message
      throw new Error(error.message || 'Signup failed. Please try again.');
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await auth().signOut();
    } catch (error: any) {
      throw new Error('Failed to logout. Please try again.');
    }
  };

  const updateUserProfile = async (data: any): Promise<void> => {
    try {
      const currentUser = auth().currentUser;
      if (!currentUser) {
        throw new Error('No authenticated user found.');
      }

      // Update Firestore document
      await firestore().collection('users').doc(currentUser.uid).update({
        ...data,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
    } catch (error: any) {
      throw new Error('Failed to update profile. Please try again.');
    }
  };

  const checkEmailExists = async (email: string): Promise<boolean> => {
    try {
      const usersSnapshot = await firestore()
        .collection('users')
        .where('email', '==', email)
        .limit(1)
        .get();
      
      return !usersSnapshot.empty;
    } catch (error) {
      console.error('Error checking email existence:', error);
      return false;
    }
  };

  const migrateUserToFirestore = async (): Promise<void> => {
    try {
      const currentUser = auth().currentUser;
      if (!currentUser) {
        throw new Error('No authenticated user found.');
      }

      // Check if user already exists in Firestore
      const userDoc = await firestore().collection('users').doc(currentUser.uid).get();
      
      if (!userDoc.exists()) {
        // Create Firestore document for existing Firebase Auth user
        await firestore().collection('users').doc(currentUser.uid).set({
          email: currentUser.email || '',
          fullName: currentUser.displayName || currentUser.email?.split('@')[0] || '',
          displayName: currentUser.displayName || currentUser.email?.split('@')[0] || '',
          uid: currentUser.uid,
          createdAt: firestore.FieldValue.serverTimestamp(),
          updatedAt: firestore.FieldValue.serverTimestamp(),
          isActive: true,
          preferences: {
            notifications: true,
            darkMode: true,
          },
          profile: {
            avatar: null,
            bio: '',
            location: '',
          }
        });
      }
    } catch (error: any) {
      throw new Error('Failed to migrate user data. Please try again.');
    }
  };

  const getFirebaseErrorMessage = (errorCode: string): string => {
    switch (errorCode) {
      case 'auth/user-not-found':
        return 'No user found with this email address.';
      case 'auth/wrong-password':
        return 'Incorrect password. Please try again.';
      case 'auth/invalid-email':
        return 'Invalid email address.';
      case 'auth/user-disabled':
        return 'This account has been disabled.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists.';
      case 'auth/weak-password':
        return 'Password is too weak. Please choose a stronger password.';
      case 'auth/network-request-failed':
        return 'Network error. Please check your connection.';
      case 'auth/too-many-requests':
        return 'Too many failed attempts. Please try again later.';
      case 'firestore/permission-denied':
        return 'Permission denied. Please contact support.';
      case 'firestore/unavailable':
        return 'Service temporarily unavailable. Please try again.';
      case 'firestore/deadline-exceeded':
        return 'Request timeout. Please try again.';
      default:
        return 'An error occurred. Please try again.';
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, signup, logout, updateUserProfile, checkEmailExists, migrateUserToFirestore, user, loading }}>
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
