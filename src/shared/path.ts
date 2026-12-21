/** Shared by the file tree, Hook picker and host-side path validation. */
export const validPart = (part: string) => !!part && !part.startsWith('.') && part !== 'node_modules' && !/[\\:\x00-\x1f]/.test(part)
