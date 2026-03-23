import { cookies } from 'next/headers';

const apiInternalUrl = process.env.API_INTERNAL_URL || 'http://localhost:4000';

export async function fetchWithAuth(path: string) {
  const cookieHeader = cookies().toString();

  return fetch(`${apiInternalUrl}${path}`, {
    headers: {
      cookie: cookieHeader
    },
    cache: 'no-store'
  });
}
