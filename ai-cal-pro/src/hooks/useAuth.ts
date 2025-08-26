import { useState } from 'react';

export function useAuth() {
  // Stubbed auth; replace with Firebase later
  const [userId] = useState<string>('local-user');
  return { userId };
}

