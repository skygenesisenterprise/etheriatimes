import { addEtheriatimesNetworkToService } from "@etheriatimes/server";
import { describe, expect, it } from "vitest";

describe("addEtheriatimesNetworkToService", () => {
	it("should add network to an empty array", () => {
		const result = addEtheriatimesNetworkToService([]);
		expect(result).toEqual(["etheriatimes-network", "default"]);
	});

	it("should not add duplicate network to an array", () => {
		const result = addEtheriatimesNetworkToService(["etheriatimes-network"]);
		expect(result).toEqual(["etheriatimes-network", "default"]);
	});

	it("should add network to an existing array with other networks", () => {
		const result = addEtheriatimesNetworkToService(["other-network"]);
		expect(result).toEqual(["other-network", "etheriatimes-network", "default"]);
	});

	it("should add network to an object if networks is an object", () => {
		const result = addEtheriatimesNetworkToService({ "other-network": {} });
		expect(result).toEqual({
			"other-network": {},
			"etheriatimes-network": {},
			default: {},
		});
	});

	it("should not duplicate default network when already present", () => {
		const result = addEtheriatimesNetworkToService(["default", "etheriatimes-network"]);
		expect(result).toEqual(["default", "etheriatimes-network"]);
	});
});
