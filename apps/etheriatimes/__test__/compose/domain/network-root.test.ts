import { addEtheriatimesNetworkToRoot } from "@etheriatimes/server";
import { describe, expect, it } from "vitest";

describe("addEtheriatimesNetworkToRoot", () => {
	it("should create network object if networks is undefined", () => {
		const result = addEtheriatimesNetworkToRoot(undefined);
		expect(result).toEqual({ "etheriatimes-network": { external: true } });
	});

	it("should add network to an empty object", () => {
		const result = addEtheriatimesNetworkToRoot({});
		expect(result).toEqual({ "etheriatimes-network": { external: true } });
	});

	it("should not modify existing network configuration", () => {
		const existing = { "etheriatimes-network": { external: false } };
		const result = addEtheriatimesNetworkToRoot(existing);
		expect(result).toEqual({ "etheriatimes-network": { external: true } });
	});

	it("should add network alongside existing networks", () => {
		const existing = { "other-network": { external: true } };
		const result = addEtheriatimesNetworkToRoot(existing);
		expect(result).toEqual({
			"other-network": { external: true },
			"etheriatimes-network": { external: true },
		});
	});
});
