'use client';

import { useEffect, useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase/client';
import { useAuthStore } from '@/store/authStore';
import { getProfile } from '@/lib/supabase/queries';
import { User } from '@/types';

export function useAuth() {
  const router = useRouter();
  const { user, profile, isLoading, isAuthenticated, setUser, setProfile, setLoading, signOut: storeSignOut } = useAuthStore();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) {
          console.error('Error getting session:', error);
          setLoading(false);
          return;
        }

        if (session?.user) {
          const userData: User = {
            id: session.user.id,
            email: session.user.email || '',
            user_metadata: session.user.user_metadata,
          };
          setUser(userData);

          // Fetch profile
          const profileData = await getProfile(session.user.id);
          if (profileData) {
            setProfile(profileData);
          }
        }
      } catch (error) {
        console.error('Error in auth initialization:', error);
      } finally {
        setLoading(false);
      }
    };

    getInitialSession();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const userData: User = {
          id: session.user.id,
          email: session.user.email || '',
          user_metadata: session.user.user_metadata,
        };
        setUser(userData);

        // Fetch profile
        const profileData = await getProfile(session.user.id);
        if (profileData) {
          setProfile(profileData);
        }
      } else if (event === 'SIGNED_OUT') {
        storeSignOut();
      } else if (event === 'USER_UPDATED' && session?.user) {
        const userData: User = {
          id: session.user.id,
          email: session.user.email || '',
          user_metadata: session.user.user_metadata,
        };
        setUser(userData);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [setUser, setProfile, setLoading, storeSignOut]);

  const signOut = useCallback(async () => {
    setIsSigningOut(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      storeSignOut();
      router.push('/');
      router.refresh();
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      setIsSigningOut(false);
    }
  }, [storeSignOut, router]);

  const refreshProfile = useCallback(async () => {
    if (user?.id) {
      const profileData = await getProfile(user.id);
      if (profileData) {
        setProfile(profileData);
      }
    }
  }, [user?.id, setProfile]);

  // Prevent hydration mismatch by returning loading state until mounted
  return {
    user: mounted ? user : null,
    profile: mounted ? profile : null,
    isLoading: mounted ? isLoading : true,
    isAuthenticated: mounted ? isAuthenticated : false,
    isSigningOut,
    signOut,
    refreshProfile,
  };
}
