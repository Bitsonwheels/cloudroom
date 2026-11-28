import { describe, expect, it } from "vitest";
import { macArchivesFor } from "../scripts/prepare-runtimes.mjs";

describe("macArchivesFor", () => {
  it("pins the Intel x64 binaries and the shared sources", () => {
    const archives = macArchivesFor("x64");
    const python = archives.find(([name]) => name === "python.tar.gz");
    const git = archives.find(([name]) => name === "git.tar.gz");

    expect(python?.[1]).toContain("x86_64-apple-darwin");
    expect(python?.[2]).toBe(
      "6bab7fa97d4f2ddba86da0e05acff66c53b5edaca1df8edcf00ddca785a9c59b",
    );
    expect(git?.[1]).toContain("macOS-x64");
    expect(git?.[2]).toBe(
      "ae6686718aa34f4140424db16b92a47dcffd6d1f312eb8b5f3b267f7404e2680",
    );
    expect(archives.map(([name]) => name)).toContain("git-source.tar.gz");
    expect(archives.map(([name]) => name)).toContain("cacert.pem");
  });

  it("keeps the Apple Silicon binaries on arm64", () => {
    const archives = macArchivesFor("arm64");

    expect(archives.find(([name]) => name === "python.tar.gz")?.[1]).toContain(
      "aarch64-apple-darwin",
    );
    expect(archives.find(([name]) => name === "git.tar.gz")?.[1]).toContain(
      "macOS-arm64",
    );
  });

  it("refuses an unknown architecture", () => {
    expect(() => macArchivesFor("ia32")).toThrow(/No bundled macOS runtimes/);
  });
});
