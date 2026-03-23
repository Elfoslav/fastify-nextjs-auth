import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const apiInternalUrl = process.env.API_INTERNAL_URL || 'http://localhost:4000';

export async function requireUser() {
  const cookieHeader = cookies().toString();

  const response = await fetch(`${apiInternalUrl}/api/me`, {
    headers: {
      cookie: cookieHeader
    },
    cache: 'no-store'
  });

  if (!response.ok) {
    redirect('/login');
  }

  const data = await response.json();
  return data.user as { id: number; email: string; name: string | null; created_at: string };
}
