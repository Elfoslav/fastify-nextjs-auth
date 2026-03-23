export default function HomePage() {
  return (
    <div className="card">
      <h1>Fastify + Next.js Auth Demo</h1>
      <p>Use the links below to register, log in, and access protected pages.</p>
      <div className="notice">
        The API runs on port 4000 and is proxied through Next.js as /api.
      </div>
    </div>
  );
}
