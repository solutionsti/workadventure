import { createServer } from "node:http";
import { createHandler } from "./app.ts";
import { loadConfig } from "./config.ts";
import { KeycloakDirectory } from "./keycloak.ts";

const config = loadConfig(process.env);
const handler = createHandler(config, new KeycloakDirectory(config));

const server = createServer((req, res) => {
    handler(req, res).catch((error: unknown) => console.error("Unhandled request error", error));
});
server.listen(config.port, () => console.info(`Painel listening on port ${config.port}`));
process.once("SIGTERM", () => server.close(() => process.exit(0)));
