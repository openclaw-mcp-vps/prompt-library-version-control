export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-24">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded px-3 py-1 text-xs text-[#58a6ff] mb-6 tracking-widest uppercase">
          Git-like versioning for AI prompts
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Version Control for<br />
          <span className="text-[#58a6ff]">AI Prompt Libraries</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Branch, merge, diff, and roll back your prompt engineering work — just like Git, built for AI teams.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded transition-colors text-sm"
        >
          Start for $15/mo
        </a>
        <div className="mt-12 bg-[#161b22] border border-[#30363d] rounded-lg p-6 text-left text-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block"></span>
            <span className="text-[#8b949e] ml-2">prompt-vcs terminal</span>
          </div>
          <div className="space-y-1 text-[#c9d1d9]">
            <p><span className="text-[#58a6ff]">$</span> pvcs branch create feature/chain-of-thought</p>
            <p><span className="text-[#3fb950]">✓</span> Branch created from <span className="text-[#f78166]">main@v42</span></p>
            <p><span className="text-[#58a6ff]">$</span> pvcs diff main feature/chain-of-thought</p>
            <p className="text-[#3fb950]">+ You are a helpful assistant. Think step by step.</p>
            <p className="text-[#f78166]">- You are a helpful assistant.</p>
            <p><span className="text-[#58a6ff]">$</span> pvcs merge feature/chain-of-thought main</p>
            <p><span className="text-[#3fb950]">✓</span> Merged. Prompt version bumped to <span className="text-[#e3b341]">v43</span></p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-24" id="pricing">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-lg p-8 bg-[#161b22] max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] text-xs uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">/month per workspace</div>
          <ul className="text-left space-y-3 text-sm mb-8">
            {[
              'Unlimited prompts & versions',
              'Branching & merging workflows',
              'Visual diff for prompt changes',
              'Rollback to any version instantly',
              'Team collaboration & comments',
              'API access for CI/CD pipelines'
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#3fb950]">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded transition-colors text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How is this different from storing prompts in a Git repo?',
              a: 'PromptVCS understands prompt semantics — it tracks model parameters, token counts, and test results alongside text. Diffs highlight meaningful changes, not just line differences, and you can run A/B evaluations directly from the branch view.'
            },
            {
              q: 'Can I integrate it with my existing LLM pipeline?',
              a: 'Yes. Every prompt version gets a stable API endpoint. Your code fetches the pinned version at runtime, so deployments are reproducible and rollbacks take seconds without a code deploy.'
            },
            {
              q: 'Is there a free trial?',
              a: 'Yes — 14 days free, no credit card required. You get full access to all Pro features so you can evaluate the tool with your real prompt library before committing.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
