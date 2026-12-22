export interface Config {
    port: number;
    /** Public address of this panel, without a trailing slash. */
    panelUrl: string;
    /** Address of the world, where an invited person lands after choosing a password. */
    worldUrl: string;
    /** Public address of Keycloak, without a trailing slash. */
    keycloakUrl: string;
    realm: string;
    clientId: string;
    clientSecret: string;
    sessionSecret: string;
}

export function loadConfig(env: Record<string, string | undefined>): Config {
    const required = (name: string): string => {
        const value = env[name];
        if (!value) {
            throw new Error(`Missing environment variable ${name}`);
        }
        return value.replace(/\/+$/, "");
    };
    const sessionSecret = required("SESSION_SECRET");
    if (sessionSecret.length < 32) {
        throw new Error("SESSION_SECRET must be at least 32 characters long");
    }
    return {
        port: Number(env.PORT ?? 3000),
        panelUrl: required("PANEL_URL"),
        worldUrl: required("WORLD_URL"),
        keycloakUrl: required("KEYCLOAK_URL"),
        realm: env.KEYCLOAK_REALM || "workadventure",
        clientId: env.CLIENT_ID || "painel",
        clientSecret: required("CLIENT_SECRET"),
        sessionSecret,
    };
}
