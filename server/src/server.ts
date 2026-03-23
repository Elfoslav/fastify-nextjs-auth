import "dotenv/config";
import Fastify from "fastify";
import { securityPlugin } from "./plugins/security.js";
import { authPlugin } from "./plugins/auth.js";
import { csrfRoutes } from "./routes/csrf.js";
import { authRoutes } from "./routes/auth.js";
import { protectedRoutes } from "./routes/protected.js";

const {
	PORT = "4000",
	HOST = "127.0.0.1",
	FRONTEND_ORIGIN = "http://localhost:3000",
	JWT_SECRET,
	COOKIE_SECRET,
	NODE_ENV,
} = process.env;

if (!JWT_SECRET || !COOKIE_SECRET) {
	// eslint-disable-next-line no-console
	console.error("Missing JWT_SECRET or COOKIE_SECRET in environment.");
	process.exit(1);
}

const isProd = NODE_ENV === "production";

const fastify = Fastify({
	logger: true,
	trustProxy: true,
});

fastify.register(securityPlugin, {
	frontendOrigin: FRONTEND_ORIGIN,
	cookieSecret: COOKIE_SECRET,
});

fastify.register(authPlugin, { jwtSecret: JWT_SECRET });

fastify.register(csrfRoutes, { isProd });
fastify.register(authRoutes, { frontendOrigin: FRONTEND_ORIGIN, isProd });
fastify.register(protectedRoutes);

fastify.setErrorHandler((error, request, reply) => {
	request.log.error(error);
	reply.code(500).send({ error: "Internal Server Error" });
});

fastify.listen({ port: Number(PORT), host: HOST });
