import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runEtheriatimesd } from "../../../commands/etheriatimesd.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/etheriatimesd.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runEtheriatimesd: vi.fn(),
}));

describe("cf tunnels ready", () => {
	beforeEach(() => {
		vi.mocked(runEtheriatimesd).mockReset();
		vi.mocked(runEtheriatimesd).mockResolvedValue(0);
	});

	it("passes an explicit metrics address as a tunnel-level option", async () => {
		const result = await runCf([
			"tunnels",
			"ready",
			"--metrics",
			"127.0.0.1:20241",
		]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"tunnel",
			"--metrics",
			"127.0.0.1:20241",
			"ready",
		]);
	});

	it("requires the metrics address expected by etheriatimesd", async () => {
		await expect(runCf(["tunnels", "ready"])).rejects.toThrow(
			"Missing required argument: metrics"
		);
		expect(runEtheriatimesd).not.toHaveBeenCalled();
	});

	it("rejects local mode before starting etheriatimesd", async () => {
		await expect(
			runCf(["tunnels", "ready", "--metrics", "127.0.0.1:20241", "--local"])
		).rejects.toThrow("--local is not supported by cf tunnels ready.");
		expect(runEtheriatimesd).not.toHaveBeenCalled();
	});
});
