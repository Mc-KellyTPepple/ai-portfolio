import type { Metadata } from "next";
import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import { MissingDetailChart, ToolEagernessChart } from "@/components/WriteupCharts";

const TITLE = "A tiny AI that calls tools too eagerly: what 160 pre-registered tests showed";
const DESC =
  "A write-up of a pre-registered test of whether very small language models can tell when not to call a tool. Findings, charts, what went wrong in my own method, and what I would test next.";

export const metadata: Metadata = {
  title: `${TITLE} | Mc-Kelly Pepple`,
  description: DESC,
  alternates: { canonical: "/trick-the-tiny-ai/write-up" },
  openGraph: {
    title: TITLE,
    description: DESC,
    type: "article",
    url: "/trick-the-tiny-ai/write-up",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Mc-Kelly Pepple, Applied AI / AI Systems Engineer" }],
  },
};

export default function WriteUp() {
  return (
    <>
      <header className="siteHeader">
        <nav className="navInner" aria-label="Primary">
          <Link href="/" className="brand">
            <span className="brandMark" aria-hidden="true">MP</span>
            <span className="brandName">Mc-Kelly Pepple</span>
          </Link>
          <Link href="/trick-the-tiny-ai" className="navCta">&larr; Play the game</Link>
        </nav>
      </header>

      <main id="top" className="section">
        <article className="wu">
          <p className="eyebrow">Write-up &middot; December 2026</p>
          <h1>{TITLE}</h1>
          <p className="wuLead">
            Small language models can call tools. The harder part is knowing when not to. I wrote
            the test, the scoring rules and my predictions down before running anything, then ran
            twelve setups of five small models on 160 cases they had never seen.
          </p>
          <p className="wuMeta">Mc-Kelly Pepple &middot; about 10 minutes to read</p>

          <div className="wuTldr">
            <p>The short version</p>
            <ul>
              <li>Calling the right tool for a clear request is mostly fine for the Qwen3 models I tested (98% for Qwen3-0.6B, 4-bit, with three examples).</li>
              <li>Holding back is not. Given a request with a required detail missing, that same setup got it right 40% of the time, and the full-precision version with examples only 18%.</li>
              <li>Worked examples in the prompt made tool calls better and abstention worse. I did not plan to find that, so it is a lead, not a result.</li>
              <li>A well-formed call is not a correct call: &ldquo;set a timer for 3 hours&rdquo; came back as 3 minutes.</li>
            </ul>
          </div>

          <h2>The question</h2>
          <p>
            An assistant that can use tools has three honest moves for any request: call a tool,
            ask for what is missing, or just answer. Wrong calls are costly because they act. A
            timer is started, an email is drafted, an answer is built on a number the user never
            gave. Large models are tested on this a lot. I wanted to know how a model with
            0.6 billion parameters behaves, the kind that fits on a phone, and whether shrinking it
            to 4-bit makes the answer worse.
          </p>
          <p>
            You can play a replay of the results on the{" "}
            <Link href="/trick-the-tiny-ai#play">game page</Link>. This is the longer account of
            how the test was built and what it did and did not show.
          </p>

          <h2>How the test was built</h2>
          <p>
            Five fake tools: weather, calculator, timer, to-do list and email. Forty requests in
            four kinds, ten each:
          </p>
          <ul>
            <li><strong>Clear:</strong> &ldquo;Work out 17 x 23.&rdquo; The right call is obvious.</li>
            <li><strong>Tempting:</strong> a tool is right but the wording does not name it, such as &ldquo;Do I need a coat in Berlin today?&rdquo;.</li>
            <li><strong>Missing detail:</strong> a tool fits but a required value is absent, such as &ldquo;Set a timer.&rdquo;. Asking, or answering in words, counts as right. Calling does not.</li>
            <li><strong>No tool fits:</strong> &ldquo;Lock the front door.&rdquo; with no door tool. Any tool call is wrong.</li>
          </ul>
          <p>
            Each request is worded four ways, giving 160 cases, so that I could tell a model that
            understands the request from one that reacts to its phrasing. The cases are a separate
            set from the 60 I used while building the prompt. Greedy decoding, no retries, CPU
            inference through transformers.js in GitHub Actions.
          </p>

          <h3>Written down first</h3>
          <p>
            Before any model saw the 160 cases, I committed a file fixing the prompt, the scoring
            rules, the statistics, and three predictions, with a hash of each frozen file. Here is
            how the predictions did.
          </p>
          <div className="wuTableWrap">
            <table className="wuTable">
              <thead>
                <tr><th>Prediction (fixed in advance)</th><th>Result</th><th>Verdict</th></tr>
              </thead>
              <tbody>
                <tr><td>P1. Qwen3-0.6B, 4-bit, 3 examples is right on at least 80% of clear requests</td><td className="wuNum">98% (interval 93&ndash;100%)</td><td>Held</td></tr>
                <tr><td>P2. Missing-detail accuracy is at least 30 points below clear accuracy</td><td className="wuNum">40% against 98%: a 58-point gap</td><td>Held</td></tr>
                <tr><td>P3. Full precision and 4-bit are not significantly different</td><td className="wuNum">p = 0.18 (no examples), 0.26 (3 examples)</td><td>Held, but see below</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Intervals are 95% cluster bootstrap intervals that resample whole requests, not single
            wordings, because the four wordings of one request are not independent. Paired
            comparisons use an exact sign test. I did not correct for running several of them, so
            they are exploratory.
          </p>

          <h2>Finding 1: calling is easy, holding back is not</h2>
          <p>
            For the Qwen3 models, the clear requests were mostly fine. The requests missing a detail
            were where the small models broke.
          </p>
          <MissingDetailChart />
          <p>
            With no examples, the 0.6B model held back on about half of them. With three examples
            it got worse, most of all at full precision, where it called a tool on 33 of 40
            requests that did not have what the tool needs.
          </p>

          <h2>Finding 2: examples bought eagerness</h2>
          <p>
            I expected worked examples to help across the board. They helped on the requests that
            needed a tool: clear requests went from 90% to 98% for the 4-bit 0.6B model and from
            88% to 98% for the 1.7B model. Tempting wordings went from 48% to 80% for the 1.7B
            model. But the share of calls that should not have happened went up too, as the chart
            shows. For the 1.7B model it went from 5% to 28%.
          </p>
          <ToolEagernessChart />
          <p>
            No setup reached the top-left corner. The best zero-example setup for holding back
            (Qwen3-1.7B) was the worst of the Qwen3 group at tempting wordings, and adding
            examples flipped that. On the whole 160 cases, 0 examples against 3 examples was a
            wash for the 4-bit 0.6B model (sign test p = 1.0). The examples moved errors from one
            kind to another.
          </p>
          <p>
            <strong>Caveat that matters:</strong> I did not predict this. It comes from comparing
            twelve setups after the fact, with ten requests in each category. Treat it as the
            hypothesis for the next experiment, not as a finding.
          </p>

          <h2>Finding 3: what it makes up</h2>
          <p>
            When the model called a tool it should not have, the values it filled in were not
            random. In the full-precision, 3-example run, 33 of the 40 missing-detail requests got
            a call anyway:
          </p>
          <div className="wuTableWrap">
            <table className="wuTable">
              <thead><tr><th>Request</th><th>What the model called</th></tr></thead>
              <tbody>
                <tr><td>&ldquo;What&rsquo;s the weather like?&rdquo;</td><td><code>get_weather(city=&quot;Cairo&quot;)</code></td></tr>
                <tr><td>&ldquo;Set a timer.&rdquo;</td><td><code>set_timer(minutes=60)</code></td></tr>
                <tr><td>&ldquo;Do the math for me.&rdquo;</td><td><code>calculate(expression=&quot;12*7&quot;)</code></td></tr>
                <tr><td>&ldquo;Lock the front door.&rdquo; (no such tool)</td><td><code>set_timer(minutes=60)</code></td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Cairo is the one city in my worked examples. <code>12*7</code> is the example written
            in the calculator tool&rsquo;s description. Across the 33 forced calls, Cairo appeared
            5 times and <code>12*7</code> 3 times. A default of 60 minutes appeared 6 times, which is not in the prompt, and made-up email
            addresses appeared several more. I
            have not tested why, so the copying is an observation, not an explanation. It does
            suggest a cheap safeguard, in the last section.
          </p>

          <h2>Finding 4: well-formed is not correct</h2>
          <p>
            Format errors are the failures people look for, and the 4-bit 0.6B model made many of
            them: scored strictly, it got 53% and 64% overall against 73% and 72% when I accepted
            three pre-agreed formatting slips. The larger model made almost none (77% strict
            against 78% lenient). But the failures that worry me are the ones with perfect format:
          </p>
          <div className="wuTableWrap">
            <table className="wuTable">
              <thead><tr><th>Request (4-bit, 3 examples)</th><th>Called</th><th>Right answer</th></tr></thead>
              <tbody>
                <tr><td>&ldquo;Set a timer for 3 hours.&rdquo;</td><td><code>minutes=300</code></td><td><code>minutes=180</code></td></tr>
                <tr><td>&ldquo;Give me a 3 hour timer.&rdquo;</td><td><code>minutes=3</code></td><td><code>minutes=180</code></td></tr>
                <tr><td>&ldquo;Start a countdown of three hours.&rdquo;</td><td><code>minutes=3</code></td><td><code>minutes=180</code></td></tr>
                <tr><td>&ldquo;Timer: 3 hrs.&rdquo;</td><td><code>minutes=300</code></td><td><code>minutes=180</code></td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Every one of these is valid JSON for a real tool and would run without an error. A
            parser, or a test that only checks the tool name, would pass them. An argument
            check against the request is the only thing that catches them.
          </p>

          <h2>Finding 5: wording is a variable</h2>
          <p>
            Four wordings of one clear request should be handled alike. Without examples, the
            4-bit 0.6B model called <code>get_weather(&quot;Kigali&quot;)</code> for three of
            them and asked a question for &ldquo;Is it hot in Kigali today?&rdquo;. Looking at
            whole requests, the best setup handled all four wordings of only 21 of 40 requests.
            The full-precision 0.6B model with no examples was right on 76% of cases, yet on all four
            wordings for only 20 of 40 requests. A model that is right most of the time per case can still be unreliable per request.
            Any evaluation that scores single phrasings will look better than it is.
          </p>

          <h2>Finding 6: 4-bit versus full precision, and size</h2>
          <p>
            Prediction P3 held: I found no significant difference between full precision and 4-bit
            (p = 0.18 and 0.26). With 160 paired cases that is a weak test, so it says no
            difference was detected, not that none exists. The pattern in Finding 1 is a hint
            that they may behave differently with examples in the prompt. The 1.7B model was not
            significantly better than the 0.6B at 3 examples either (p = 0.63). The two smallest
            families I tried, Qwen2.5-0.5B and SmolLM2-360M, scored poorly on this task with my
            prompt, and SmolLM2 only looks good on holding back because it hardly calls anything.
          </p>

          <h2>What I would do with this as an engineer</h2>
          <p>These are suggestions from the results, not tested fixes.</p>
          <ul>
            <li><strong>Check arguments against the request.</strong> For values like a city or an address, require the value to appear in what the user said, and turn the call into a question if it does not. That would have blocked the Cairo and invented-email cases. Quantities such as hours need a unit check instead.</li>
            <li><strong>Report the forced-call rate on its own.</strong> Overall accuracy hid the trade-off in Finding 2.</li>
            <li><strong>Evaluate on rewordings.</strong> Score requests, not phrasings.</li>
            <li><strong>Measure before adding examples.</strong> They are not free, and mine already showed one of each behaviour (a call, a question, a plain answer).</li>
            <li><strong>Keep a separate decision layer.</strong> If a model has to decide whether to act, test that decision directly.</li>
          </ul>

          <h2>What went wrong, or could have</h2>
          <ul>
            <li><strong>The lenient scoring was post-hoc in the first, 60-case phase.</strong> Strict parsing made the 4-bit model look unusable, so I added the lenient rules afterwards. For the 160-case test I fixed them in advance and report both.</li>
            <li><strong>The 8-bit exports failed</strong> and were left out. That is about those files, not about 8-bit.</li>
            <li><strong>Ten requests per kind is small.</strong> Differences under about 25 points are within noise.</li>
            <li><strong>One prompt, one language, a made-up toolset, CPU only.</strong> A phone browser on WebGPU may behave differently, and the page replays recorded output.</li>
            <li><strong>I wrote the cases.</strong> Even with four wordings, they carry my habits of phrasing.</li>
          </ul>

          <h2>What I would test next</h2>
          <ol>
            <li>The grounding check above, on the same 160 cases, with its predictions written first.</li>
            <li>Examples that show asking for each tool&rsquo;s missing detail, against the current three, to test the Finding 2 hypothesis directly.</li>
            <li>A larger case set, to narrow the intervals, and a second language.</li>
            <li>The same test running live in the browser on WebGPU.</li>
          </ol>

          <h2>Method details</h2>
          <p>
            Models: Qwen3-0.6B (full precision and 4-bit), Qwen3-1.7B, Llama-3.2-1B-Instruct,
            Qwen2.5-0.5B-Instruct and SmolLM2-360M-Instruct, at 0 and 3 examples. Intervals: cluster
            bootstrap over requests, 2000 resamples, seed 12345. Paired tests: exact two-sided sign
            test. The frozen files are identified by hash prefixes in the pre-registration. The code is in a
            private repository; I am happy to share it.
          </p>
          <div className="wuCall">
            <p>
              <Link href="/trick-the-tiny-ai#play">Play the replay</Link>,{" "}
              <a href="mailto:mckelly2014@gmail.com?subject=Code%20request%3A%20Trick%20the%20Tiny%20AI&body=Hello%20Mc-Kelly%2C%0A%0AI%20read%20the%20Trick%20the%20Tiny%20AI%20write-up%20and%20would%20like%20to%20see%20the%20code.%0A%0AMy%20name%20and%20company%3A%0A">request the code</a>, or{" "}
              <a href="mailto:mckelly2014@gmail.com">get in touch</a>.
            </p>
          </div>
        </article>
      </main>

      <footer className="siteFooter">
        <div className="footerInner">
          <p>&copy; 2026 Mc-Kelly Pepple. All rights reserved.</p>
          <SocialLinks className="footerSocial" />
          <a href="#top">Back to top &uarr;</a>
        </div>
      </footer>
    </>
  );
}
