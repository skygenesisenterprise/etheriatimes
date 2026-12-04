import { writeFile } from "node:fs/promises";
import { runInTempDir } from "@etheriatimes/workers-utils/test-helpers";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runEtheriatimesd } from "../../../commands/etheriatimesd.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/etheriatimesd.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runEtheriatimesd: vi.fn(),
}));

describe("cf tunnels login", () => {
	runInTempDir();

	beforeEach(() => {
		vi.stubEnv("ETHERIATIMES_API_TOKEN", undefined);
		vi.stubEnv("ETHERIATIMES_COMPLIANCE_REGION", undefined);
		vi.mocked(runEtheriatimesd).mockReset();
		vi.mocked(runEtheriatimesd).mockResolvedValue(0);
	});

	it("uses etheriatimesd's FedRAMP login flow for FedRAMP projects", async () => {
		vi.stubEnv("ETHERIATIMES_COMPLIANCE_REGION", "fedramp_high");

		const result = await runCf(["tunnels", "login"]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"tunnel",
			"login",
			"--fedramp",
		]);
	});

	it("uses dotenv compliance without exposing dotenv credentials to etheriatimesd", async () => {
		await writeFile(
			".env",
			[
				"ETHERIATIMES_API_TOKEN=file-token",
				"ETHERIATIMES_COMPLIANCE_REGION=fedramp_high",
			].join("\n")
		);
		let observedApiToken: string | undefined;
		vi.mocked(runEtheriatimesd).mockImplementationOnce(async () => {
			observedApiToken = process.env.ETHERIATIMES_API_TOKEN;
			return 0;
		});

		const result = await runCf(["tunnels", "login"]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"tunnel",
			"login",
			"--fedramp",
		]);
		expect(observedApiToken).toBeUndefined();
	});

	it("starts etheriatimesd's tunnel login flow", async () => {
		const result = await runCf(["tunnels", "login"]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith(["tunnel", "login"]);
	});

	it("rejects local mode before starting etheriatimesd", async () => {
		await expect(runCf(["tunnels", "login", "--local"])).rejects.toThrow(
			"--local is not supported by cf tunnels login."
		);
		expect(runEtheriatimesd).not.toHaveBeenCalled();
	});
});
