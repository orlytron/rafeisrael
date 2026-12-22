export const reading = Object.entries(import.meta.glob('./reading/*.md', { eager: true }))
  .map(([p, m]) => ({ slug: p.split('/').pop().replace('.md', ''), Content: m.Content, written: m.rawContent().trim().length > 0, issue: 1, ...m.frontmatter }))
  .sort((a, b) => b.issue - a.issue || a.order - b.order);

// Every article ends on a W or an L, and says why.
for (const a of reading) if (!/^[WL]$/.test(a.result) || !a.verdict) throw new Error(`${a.slug} needs a result (W or L) and a verdict`);

// Each magazine on the table is an issue. The newest is on top. Fifteen articles fill one.
export const issues = [
  { n: 1, color: '#8ffb7c', inside: '#e6dfb0', top: true, art: '/art/read-chair.webp', w: 824, h: 702 },
  { n: 2, color: '#6dabe4', inside: '#6dabe4', art: '/art/read-bench.webp', w: 822, h: 506 },
].map((i) => ({ ...i, articles: reading.filter((a) => a.issue === i.n) }));
export const latest = issues[issues.length - 1];
export const issueUrl = (n) => (n === latest.n ? '/reading/' : `/reading/issue-${n}/`);
