import { PromoBanner } from "./PromoBanner";
import type { RichContent } from "./types";
const registry = { promoBanner: PromoBanner };
export function RichBlock({ content }: { content: RichContent }) {
  const Component = registry[content.type];
  return <Component {...content.props} />;
}
