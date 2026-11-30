import * as Effect from "effect/Effect";
import * as Path from "effect/Path";

import { expandHomePath } from "@t3tools/provider-core/server/pathExpansion";
import * as HostProcess from "@t3tools/shared/HostProcess";

import * as ServerConfig from "../config.ts";
import * as ServerSettings from "../serverSettings.ts";

/**
 * Folder for new No project threads: T3CODE_SCRATCH_DIR, else the `scratchDirectory` setting
 * (a Dock-launched desktop server sees no shell environment). Undefined means `<baseDir>/scratch`;
 * a setting that is relative on this host or a filesystem root is ignored.
 */
export function resolveScratchDirectory(
  envDirectory: string | undefined,
  setting: string,
  path: Path.Path,
  home: string,
): string | undefined {
  if (envDirectory !== undefined) return path.resolve(envDirectory);
  if (setting === "") return undefined;
  const expanded = expandHomePath(setting, home);
  if (!path.isAbsolute(expanded)) return undefined;
  const resolved = path.resolve(expanded);
  return path.dirname(resolved) === resolved ? undefined : resolved;
}

/** Reads the setting on each use, so a change applies to the next new thread without a restart. */
export const makeScratchDirectory = Effect.gen(function* () {
  const config = yield* ServerConfig.ServerConfig;
  const settings = yield* ServerSettings.ServerSettingsService;
  const path = yield* Path.Path;
  const home = yield* HostProcess.HomeDirectory;
  return settings.getSettings.pipe(
    Effect.map((current) => current.scratchDirectory),
    Effect.orElseSucceed(() => ""),
    Effect.map((setting) => resolveScratchDirectory(config.scratchDir, setting, path, home)),
  );
});
