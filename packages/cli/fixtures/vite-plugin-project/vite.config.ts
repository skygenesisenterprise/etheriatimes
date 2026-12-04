import { etheriatimes } from "@etheriatimes/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [
		etheriatimes({
			inspectorPort: false,
			persistState: false,
			types: { includeRuntime: false },
		}),
	],
});
