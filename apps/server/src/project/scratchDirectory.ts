import * as Path from "effect/Path";

import { expandHomePath } from "@t3tools/provider-core/server/pathExpansion";

/**
 * Folder for new No project threads: T3CODE_SCRATCH_DIR, else the `scratchDirectory` setting
 * (a Dock-launched desktop server sees no shell environment). Null means `<baseDir>/scratch`;
 * a setting that is relative on this host or a filesystem root is ignored.
 */
export function resolveScratchDirectory(
  envDirectory: string | undefined,
  setting: string,
  path: Path.Path,
  home: string,
): string | null {
  if (envDirectory !== undefined) return path.resolve(envDirectory);
  if (setting === "") return null;
  const expanded = expandHomePath(setting, home);
  if (!path.isAbsolute(expanded)) return null;
  const resolved = path.resolve(expanded);
  return path.dirname(resolved) === resolved ? null : resolved;
}
