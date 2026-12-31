import {
  createContext,
  useState,
  useContext,
  useEffect,
  type ReactNode,
} from "react";
import type { Session } from "@supabase/supabase-js";
import { supabaseClient } from "../supabaseClient";

type AuthContextType = {
  session: Session | null;
  signupNewUser: (params: {
    studentNumber: string;
    fullName: string;
    email: string;
    password: string;
  }) => Promise<{ success: boolean; data?: unknown; error?: Error }>;
  loginUser: (params: {
    email: string;
    password: string;
  }) => Promise<{ success: boolean; data?: unknown; error?: string }>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);

  const signupNewUser = async ({
    studentNumber,
    fullName,
    email,
    password,
  }: {
    studentNumber: string;
    fullName: string;
    email: string;
    password: string;
  }) => {
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: {
        data: { studentNumber, fullName },
      },
    });

    if (error) {
      console.error("there was a problem signing up: ", error);
      return { success: false, error };
    }
    return { success: true, data };
  };

  const loginUser = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) => {
    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        console.error("Sign in error occurred: ", error);
        return { success: false, error: error.message };
      }

      const { error: sessionError } = await supabaseClient.auth.setSession({
        access_token: data.session.access_token,
        refresh_token: data.session.refresh_token,
      });

      if (sessionError) {
        return { success: false, error: sessionError.message };
      }

      return { success: true, data };
    } catch (error) {
      console.error("An error occurred: ", error);
      return { success: false, error: "Something went wrong" };
    }
  };

  useEffect(() => {
    supabaseClient.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabaseClient.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signOutUser = async () => {
    const { error } = await supabaseClient.auth.signOut({ scope: "local" });
    if (error) {
      console.error("there was an error: ", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{ session, signupNewUser, loginUser, signOut: signOutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
};
