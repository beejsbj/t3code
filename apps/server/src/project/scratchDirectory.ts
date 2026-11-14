import * as Path from "effect/Path";

import { expandHomePath } from "@t3tools/provider-core/server/pathExpansion";

/**
 * Where new No project threads get their folders. T3CODE_SCRATCH_DIR (already
 * resolved by the CLI config) wins over the `scratchDirectory` setting, which a
 * GUI-launched desktop server can read when it inherits no shell environment.
 * Null means the default, `<baseDir>/scratch`; a setting that is not absolute on
 * this host, or is a filesystem root, is ignored.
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
