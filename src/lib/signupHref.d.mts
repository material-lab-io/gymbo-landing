export declare const KNOWN_SOURCES: Set<string>;
export declare function pickTags(search: string, referrerSource?: string | null): Record<string, string>;
export declare function signupHref(base: string, tags: Record<string, string> | null | undefined): string;
