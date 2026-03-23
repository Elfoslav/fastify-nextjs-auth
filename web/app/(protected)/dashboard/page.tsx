import { requireUser } from "../../../lib/requireUser";
import { fetchWithAuth } from "../../../lib/serverApi";

export default async function DashboardPage() {
	const user = await requireUser();
	const secretResponse = await fetchWithAuth("/api/secret");
	const secretData = secretResponse.ok ? await secretResponse.json() : null;

	return (
		<div className="card">
			<h1>Welcome back</h1>
			<p>Signed in as {user.email}</p>
			{secretData ? <div className="notice">{secretData.secret}</div> : null}
		</div>
	);
}
