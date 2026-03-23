import { requireUser } from '../../../lib/requireUser';

export default async function SettingsPage() {
  const user = await requireUser();

  return (
    <div className="card">
      <h1>Settings</h1>
      <div className="grid">
        <div>
          <p><strong>User ID:</strong> {user.id}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
        <div>
          <p><strong>Name:</strong> {user.name ?? 'Not set'}</p>
          <p><strong>Joined:</strong> {new Date(user.created_at).toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
