export const reading = Object.entries(import.meta.glob('./reading/*.md', { eager: true }))
  .map(([p, m]) => ({ slug: p.split('/').pop().replace('.md', ''), Content: m.Content, written: m.rawContent().trim().length > 0, ...m.frontmatter }))
  .sort((a, b) => a.order - b.order);

// Every article ends on a W or an L, and says why.
for (const a of reading) if (!/^[WL]$/.test(a.result) || !a.verdict) throw new Error(`${a.slug} needs a result (W or L) and a verdict`);
