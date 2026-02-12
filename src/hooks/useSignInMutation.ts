import { useMutation } from '@tanstack/react-query';
import { signIn } from './useSignIn';
import type { User } from '../lib/schemas';

interface SignInVariables {
  email: string;
  password: string;
}

export function useSignInMutation() {
  return useMutation<User, Error, SignInVariables>({
    mutationFn: ({ email, password }) => signIn(email, password),
  });
}
