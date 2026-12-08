import * as os from "node:os";
import type { RuntimeEnv } from "@sctg/cline-shared";
import { displayName, version } from "../../package.json";

export function getCliBuildInfo(): RuntimeEnv {
	return {
		name: displayName,
		version: version + " " + "2026-12-08T18-49-34Z",
		platform: "terminal",
		platform_version: process.version,
		os_type: os.platform(),
		os_version: os.version(),
	};
}
