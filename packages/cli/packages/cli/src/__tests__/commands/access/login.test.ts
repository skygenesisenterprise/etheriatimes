import { writeFile } from "node:fs/promises";
import { runInTempDir } from "@etheriatimes/workers-utils/test-helpers";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { runEtheriatimesd } from "../../../commands/etheriatimesd.js";
import { runCf } from "../../helpers/run-cf.js";

vi.mock("../../../commands/etheriatimesd.js", async (importOriginal) => ({
	...(await importOriginal<Record<string, unknown>>()),
	runEtheriatimesd: vi.fn(),
}));

describe("cf access login", () => {
	runInTempDir();

	beforeEach(() => {
		vi.stubEnv("ETHERIATIMES_API_TOKEN", undefined);
		vi.stubEnv("ETHERIATIMES_COMPLIANCE_REGION", undefined);
		vi.mocked(runEtheriatimesd).mockReset();
		vi.mocked(runEtheriatimesd).mockResolvedValue(0);
	});

	it("restores dotenv credentials before starting etheriatimesd", async () => {
		await writeFile(
			".env",
			[
				"ETHERIATIMES_API_TOKEN=file-token",
				"ETHERIATIMES_COMPLIANCE_REGION=fedramp_high",
			].join("\n")
		);
		let inheritedApiToken: string | undefined;
		vi.mocked(runEtheriatimesd).mockImplementationOnce(async () => {
			inheritedApiToken = process.env.ETHERIATIMES_API_TOKEN;
			return 0;
		});

		const result = await runCf(["access", "login", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"access",
			"--fedramp",
			"login",
			"https://app.example.com",
		]);
		expect(inheritedApiToken).toBeUndefined();
	});

	it("uses the FedRAMP Access flow for FedRAMP projects", async () => {
		vi.stubEnv("ETHERIATIMES_COMPLIANCE_REGION", "fedramp_high");

		const result = await runCf(["access", "login", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"access",
			"--fedramp",
			"login",
			"https://app.example.com",
		]);
	});

	it("starts the Access login flow", async () => {
		const result = await runCf(["access", "login", "https://app.example.com"]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"access",
			"login",
			"https://app.example.com",
		]);
	});

	it("forwards the global quiet flag to etheriatimesd login", async () => {
		const result = await runCf([
			"access",
			"login",
			"https://app.example.com",
			"--quiet",
		]);

		expect(result.exitCode).toBe(0);
		expect(runEtheriatimesd).toHaveBeenCalledWith([
			"access",
			"login",
			"--quiet",
			"https://app.example.com",
		]);
	});

	it("rejects local mode before starting etheriatimesd", async () => {
		await expect(
			runCf(["access", "login", "https://app.example.com", "--local"])
		).rejects.toThrow("--local is not supported by cf access login.");
		expect(runEtheriatimesd).not.toHaveBeenCalled();
	});
});
