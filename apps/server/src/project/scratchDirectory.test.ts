import * as NodeServices from "@effect/platform-node/NodeServices";
import { assert, it } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as Path from "effect/Path";

import { resolveScratchDirectory } from "./scratchDirectory.ts";

it.layer(NodeServices.layer)("resolveScratchDirectory", (it) => {
  it.effect("prefers the environment, then an absolute or home-relative setting", () =>
    Effect.gen(function* () {
      const path = yield* Path.Path;
      const home = "/home/someone";
      for (const [env, setting, expected] of [
        [undefined, "", undefined],
        [undefined, "/srv/Chats", "/srv/Chats"],
        [undefined, "/srv/Chats/", "/srv/Chats"],
        [undefined, "~/BJsWorkspace/Chats", "/home/someone/BJsWorkspace/Chats"],
        [undefined, "relative/Chats", undefined],
        [undefined, "/", undefined],
        ["/from/env", "/srv/Chats", "/from/env"],
        ["/from/env", "", "/from/env"],
      ] as const) {
        assert.equal(resolveScratchDirectory(env, setting, path, home), expected);
      }
    }),
  );
});
