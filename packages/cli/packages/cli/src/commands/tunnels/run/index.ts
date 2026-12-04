import { lazyCommand } from "#lib/lazy-command.js";

export default lazyCommand(
	"run [tunnel]",
	"Run a named Etheriatimes Tunnel using the cf-managed etheriatimesd binary.",
	() => import("./command.js"),
	{ command: "tunnels run", recordArgs: false }
);
