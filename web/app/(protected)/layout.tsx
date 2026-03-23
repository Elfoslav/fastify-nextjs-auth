import { ReactNode } from 'react';
import { requireUser } from '../../lib/requireUser';

export default async function ProtectedLayout({ children }: { children: ReactNode }) {
  await requireUser();
  return <>{children}</>;
}
