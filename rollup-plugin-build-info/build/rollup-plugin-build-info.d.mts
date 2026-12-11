export type BuildInfo = {
  branch: string;
  commit: string;
  timestamp: Date;
};
export declare function branch(): Promise<BuildInfo["branch"]>;
export declare function commit(): Promise<BuildInfo["commit"]>;
export declare function buildInfo(): Promise<BuildInfo>;
export default function plugin(): {
  name: string;
  enforce: "pre";
  buildStart(): void;
  resolveId(source: string): string | null;
  load(id: string): Promise<string | null>;
};