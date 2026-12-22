export const reading = Object.entries(import.meta.glob('./reading/*.md', { eager: true }))
  .map(([p, m]) => ({ slug: p.split('/').pop().replace('.md', ''), Content: m.Content, written: m.rawContent().trim().length > 0, ...m.frontmatter }))
  .sort((a, b) => a.order - b.order);
