import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runEtheriatimesd } from "../../../commands/etheriatimesd.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/etheriatimesd.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runEtheriatimesd: vi.fn(),
}));

describe("cf access token", () => {
	beforeEach(() => {
		vi.stubEnv("ETHERIATIMES_COMPLIANCE_REGION", undefined);
		vi.mocked(runEtheriatimesd).mockReset();
		vi.mocked(runEtheriatimesd).mockResolvedValue(0);
	});

	it("prints a token through etheriatimesd", async () => {
		const result = await runCf(["access", "token", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"access",
			"token",
			"https://app.example.com",
		]);
	});

	it("requires an application URL", async () => {
		await expect(runCf(["access", "token"])).rejects.toThrow(
			"Not enough non-option arguments"
		);
		expect(runEtheriatimesd).not.toHaveBeenCalled();
	});

	it("uses the FedRAMP Access flow from the compliance context", async () => {
		vi.stubEnv("ETHERIATIMES_COMPLIANCE_REGION", "fedramp_high");

		const result = await runCf(["access", "token", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"access",
			"--fedramp",
			"token",
			"https://app.example.com",
		]);
	});

	it("rejects local mode before starting etheriatimesd", async () => {
		await expect(
			runCf(["access", "token", "https://app.example.com", "--local"])
		).rejects.toThrow("--local is not supported by cf access token.");
		expect(runEtheriatimesd).not.toHaveBeenCalled();
	});
});
