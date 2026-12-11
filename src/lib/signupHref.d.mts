export declare const FORWARDED_SOURCES: ReadonlySet<string>;
export declare function registryRow(search: string | null | undefined): { source: string; medium: string; campaign: string | null } | null;
export declare function signupHref(base: string, source: string | null | undefined, search?: string | null): string;
