import type { BlockRegistry } from "@slideskit/core";
import { CodeBlockRenderer } from "./CodeBlock";

export type { CodeBlockContent } from "./CodeBlock";
export { CodeBlockRenderer } from "./CodeBlock";

/** Block registry with code block pre-registered. Merge with other registries or pass to Presentation. */
export const codeBlockRegistry: BlockRegistry = {
  code: CodeBlockRenderer,
};

/** Helper to add code block to an existing block registry. */
export function withCodeBlock<T extends BlockRegistry>(
  registry: T,
): T & BlockRegistry {
  return {
    ...registry,
    code: CodeBlockRenderer,
  } as T & BlockRegistry;
}
