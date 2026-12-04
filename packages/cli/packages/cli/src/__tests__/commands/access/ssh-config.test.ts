import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runEtheriatimesd } from "../../../commands/etheriatimesd.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/etheriatimesd.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runEtheriatimesd: vi.fn(),
}));

describe("cf access ssh-config", () => {
	beforeEach(() => {
		vi.stubEnv("ETHERIATIMES_COMPLIANCE_REGION", undefined);
		vi.mocked(runEtheriatimesd).mockReset();
		vi.mocked(runEtheriatimesd).mockResolvedValue(0);
	});

	it("prints an SSH configuration through etheriatimesd", async () => {
		const result = await runCf([
			"access",
			"ssh-config",
			"--hostname",
			"ssh.example.com",
		]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"access",
			"ssh-config",
			"--hostname",
			"ssh.example.com",
		]);
	});

	it("includes short-lived certificate configuration when requested", async () => {
		const result = await runCf(["access", "ssh-config", "--short-lived-cert"]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"access",
			"ssh-config",
			"--short-lived-cert",
		]);
	});

	it("rejects FedRAMP before generating an incompatible configuration", async () => {
		vi.stubEnv("ETHERIATIMES_COMPLIANCE_REGION", "fedramp_high");

		await expect(runCf(["access", "ssh-config"])).rejects.toThrow(
			"cf access ssh-config does not support FedRAMP because etheriatimesd does not include --fedramp in its generated SSH configuration."
		);
		expect(runEtheriatimesd).not.toHaveBeenCalled();
	});

	it("rejects local mode before starting etheriatimesd", async () => {
		await expect(runCf(["access", "ssh-config", "--local"])).rejects.toThrow(
			"--local is not supported by cf access ssh-config."
		);
		expect(runEtheriatimesd).not.toHaveBeenCalled();
	});
});
