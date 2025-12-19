import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'SEO Crash-Course (Chapters 1-6)',
}

export default function Home() {
  return (
    <article>
      <h1 className="text-3xl font-bold mb-4">SEO Crash-Course (Chapters 1-6)</h1>
      <p className="mb-4">
        A single page that distils the first six chapters of <em>The Beginner’s Guide to SEO</em>
        and gives you a copy-paste Vercel project Google can index today.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">1. How Search Engines Work</h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>Crawling: bots discover pages via links.</li>
        <li>Indexing: content is stored in a giant database.</li>
        <li>Ranking: algorithms pick the best results.</li>
      </ul>
      <p className="mt-2">→ Allow crawling, submit a sitemap, match search intent.</p>

      <h2 className="text-2xl font-semibold mt-8 mb-3">2. Keyword Research (long-tail first)</h2>
      <ol className="list-decimal ml-6 space-y-2">
        <li>Gather question-style long-tails from autocomplete & AnswerThePublic.</li>
        <li>Target 100-1,000 monthly searches & low competition.</li>
        <li>One primary keyword + 2-3 related terms per page.</li>
      </ol>

      <h2 className="text-2xl font-semibold mt-8 mb-3">3. On-Page SEO Checklist</h2>
      <table className="w-full text-left border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 p-2">Element</th>
            <th className="border border-gray-300 p-2">Rule</th>
          </tr>
        </thead>
        <tbody>
          <tr><td className="border border-gray-300 p-2">Title</td><td className="border border-gray-300 p-2">≤ 60 chars, primary keyword first</td></tr>
          <tr><td className="border border-gray-300 p-2">Meta description</td><td className="border border-gray-300 p-2">≤ 160 chars, CTA + keyword</td></tr>
          <tr><td className="border border-gray-300 p-2">URL</td><td className="border border-gray-300 p-2">Lowercase hyphen /seo-guide</td></tr>
          <tr><td className="border border-gray-300 p-2">H1</td><td className="border border-gray-300 p-2">Only one, includes main keyword</td></tr>
          <tr><td className="border border-gray-300 p-2">Images</td><td className="border border-gray-300 p-2">Compressed, descriptive file + alt</td></tr>
        </tbody>
      </table>

      <h2 className="text-2xl font-semibold mt-8 mb-3">4. Technical SEO Baseline</h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>HTTPS (Vercel provides it automatically)</li>
        <li>Responsive (Tailwind already mobile-first)</li>
        <li>Core Web Vitals green &gt; 90 (Next.js optimises by default)</li>
        <li>Sitemap auto-generated at /sitemap.xml</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-3">5. Off-Page SEO: 0 → 1 Links</h2>
      <ol className="list-decimal ml-6 space-y-2">
        <li>Star this repo → link from your GitHub profile.</li>
        <li>Write a Medium/Substack recap, link back.</li>
        <li>Tweet a thread @ 3 SEO influencers; ask for RT.</li>
      </ol>

      <h2 className="text-2xl font-semibold mt-8 mb-3">6. Content Cluster Example (write 5)</h2>
      <ul className="list-disc ml-6 space-y-2">
        <li>Pillar: SEO Starter Guide (this page)</li>
        <li>Cluster 1: Keyword Research Tools Compared</li>
        <li>Cluster 2: Long-Tail Keyword Examples 2025</li>
        <li>Cluster 3: Next.js SEO Best Practices</li>
        <li>Cluster 4: Google Search Console Tutorial</li>
      </ul>

      <section className="mt-10 p-4 bg-blue-50 rounded">
        <h3 className="font-semibold mb-2">Next steps?</h3>
        <p>1. Fork this repo → deploy to Vercel (robots.txt + sitemap included).</p>
        <p>2. Replace the Google verification code in layout.tsx.</p>
        <p>3. Publish Markdown posts in `data/blog` and request indexing for each URL.</p>
      </section>
    </article>
  )
}