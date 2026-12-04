/** @generated from network.subnets.etheriatimes-source.get */
import { path } from "#api";

export default {
	method: "GET",
	path: (request: Record<string, unknown>) =>
		path`/accounts/${request.account_id}/zerotrust/subnets/etheriatimes_source/${request.address_family}`,
} as const;
