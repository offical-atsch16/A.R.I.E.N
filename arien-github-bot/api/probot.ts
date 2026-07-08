import { createNodeMiddleware, createProbot } from "probot";
import app from "../src/index"; // Verweist direkt auf deine Hauptdatei im src-Ordner

const probot = createProbot();

export default createNodeMiddleware(app, { probot });
