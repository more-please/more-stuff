import { dirname } from "node:path";
import walkSync from "walk-sync";

const paths = walkSync(".", {
  globs: ["**/package.json"],
  ignore: ["**/node_modules"],
});
const packages = paths.map((p) => dirname(p)).filter((p) => p !== ".");

export default {
  packages,
  allowBuilds: {
    "@journeyapps/ts-browser-compat": true,
    "@moreplease/zig": false,
    esbuild: false,
    sharp: false,
    workerd: false,
  },
  permissions: {
    tsdown: {
      skills: true,
    },
  },
  skills: {
    dirs: [
      ".agents/skills",
      ".claude/skills",
    ],
  },
};
