import { supabase } from '@/lib/supabase/supabaseClient';

export const registerUser = async (email: string, password: string, name: string) => {
  
  try {
    const trimmedName = name.trim();
    if (!trimmedName) {
      return { success: false, message: 'Name is required.' };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { name: trimmedName } },
    });

    if (error) {
      return { success: false, message: error.message };
    }
    
    return { success: true, message: 'Registration successful!', user: data.user };
  

  } catch (err: unknown) {
    let message = 'An error occurred during registration.';

    if (err instanceof Error) {
      message = err.message;
    }

    return { success: false, message };
  }
};

