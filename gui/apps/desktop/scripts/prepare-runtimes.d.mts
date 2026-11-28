export type RuntimeArchive = [name: string, url: string, sha256: string];

export function macArchivesFor(arch: string): RuntimeArchive[];
