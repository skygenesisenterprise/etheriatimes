import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runEtheriatimesd } from "../../../commands/etheriatimesd.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/etheriatimesd.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runEtheriatimesd: vi.fn(),
}));

describe("cf tunnels diag", () => {
	beforeEach(() => {
		vi.mocked(runEtheriatimesd).mockReset();
		vi.mocked(runEtheriatimesd).mockResolvedValue(0);
	});

	it("forwards targeting and exclusion options in etheriatimesd scope", async () => {
		const result = await runCf([
			"tunnels",
			"diag",
			"--metrics",
			"127.0.0.1:20241",
			"--diag-container-id",
			"connector",
			"--diag-pod-id",
			"etheriatimesd-0",
			"--no-diag-logs",
			"--no-diag-network",
		]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"tunnel",
			"diag",
			"--metrics",
			"127.0.0.1:20241",
			"--diag-container-id",
			"connector",
			"--diag-pod-id",
			"etheriatimesd-0",
			"--no-diag-logs",
			"--no-diag-network",
		]);
	});

	it("rejects local mode before starting etheriatimesd", async () => {
		await expect(runCf(["tunnels", "diag", "--local"])).rejects.toThrow(
			"--local is not supported by cf tunnels diag."
		);
		expect(runEtheriatimesd).not.toHaveBeenCalled();
	});
});
