/**
 * Prefix root-relative href/src values in Markdown output with Astro's deployment base.
 *
 * This keeps Markdown links and public/ images working when the site is deployed under a
 * repository subpath (for example, /my-astro-site on GitHub Pages).
 */
interface HastNode {
  type: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

function addBase(value: string, base: string): string {
  // Leave fragments, relative URLs, protocol-relative URLs, and external schemes untouched.
  if (!value.startsWith('/') || value.startsWith('//')) return value;

  // Avoid adding the base twice.
  if (
    value === base ||
    value.startsWith(`${base}/`) ||
    value.startsWith(`${base}?`) ||
    value.startsWith(`${base}#`)
  ) {
    return value;
  }

  return `${base}${value}`;
}

export default function rehypeBasePaths(basePath: string) {
  const base = `/${basePath.replace(/^\/+|\/+$/g, '')}`;

  return () => (tree: HastNode) => {
    const visit = (node: HastNode): void => {
      if (node.type === 'element' && node.properties) {
        for (const attribute of ['href', 'src']) {
          const value = node.properties[attribute];
          if (typeof value === 'string') {
            node.properties[attribute] = addBase(value, base);
          }
        }
      }

      node.children?.forEach(visit);
    };

    visit(tree);
  };
}
