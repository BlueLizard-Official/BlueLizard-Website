import Image from "next/image";
import Link from "next/link";
import { SITE_DESCRIPTION, SITE_TITLE } from "./lib/metadata";

export const metadata = { title: { absolute: SITE_TITLE }, description: SITE_DESCRIPTION };

const capabilities = [
  ["01", "Draw your backend", "Put your backend parts on a visual canvas."],
  ["02", "Create APIs", "Set up routes, inputs, outputs, and checks."],
  ["03", "Model your data", "Show how your tables and data fit together."],
  ["04", "Add auth and services", "Connect users, permissions, and outside services."],
  ["05", "Export code", "Turn the visual plan into backend code you can edit."],
  ["06", "Work with AI", "Give AI a clear view of how your backend works."],
] as const;

function Arrow() { return <span aria-hidden="true">↗</span>; }

function BlueprintVisual() {
  return <div className="bl-product-window" aria-label="Conceptual BlueLizard blueprint editor preview">
    <div className="bl-window-bar"><div className="bl-window-dots" aria-hidden="true"><i /><i /><i /></div><span>blueprint / checkout-flow</span><span className="bl-window-state">concept preview</span></div>
    <div className="bl-editor">
      <aside className="bl-editor-sidebar"><span className="bl-mono-label">PROJECT</span><strong>checkout-flow</strong><span className="bl-sidebar-item bl-sidebar-item-active">◈ Blueprint</span><span className="bl-sidebar-item">▣ APIs</span><span className="bl-sidebar-item">◇ Data models</span><span className="bl-sidebar-item">⌘ Services</span><div className="bl-sidebar-footer"><span className="bl-status-dot" /> All systems visible</div></aside>
      <div className="bl-canvas"><div className="bl-canvas-toolbar"><span>Checkout / request path</span><span className="bl-zoom">− &nbsp;100%&nbsp; +</span></div><div className="bl-grid" aria-hidden="true" /><div className="bl-connection bl-connection-one" /><div className="bl-connection bl-connection-two" /><div className="bl-node bl-node-trigger"><small>API / POST</small><strong>Create order</strong><em>order.input</em><b>•••</b></div><div className="bl-node bl-node-policy"><small>POLICY</small><strong>Validate session</strong><em>auth.context</em><b>•••</b></div><div className="bl-node bl-node-store"><small>DATABASE</small><strong>Orders table</strong><em>order.record</em><b>•••</b></div><div className="bl-canvas-note"><span className="bl-note-dot" /> Blueprints make dependencies visible</div></div>
      <aside className="bl-inspector"><span className="bl-mono-label">INSPECTOR</span><h3>Validate session</h3><p>Policy node</p><dl><div><dt>Input</dt><dd>auth.context</dd></div><div><dt>On success</dt><dd>continue → store</dd></div><div><dt>Agent access</dt><dd>inspect / modify</dd></div></dl><div className="bl-inspector-rule" /><span className="bl-mono-label">AI CONTEXT</span><p className="bl-inspector-copy">The agent can see the request path, the policy checkpoint, and the dependency that changes.</p></aside>
    </div>
  </div>;
}

function CodePreview() {
  return <div className="bl-code-card" aria-label="Conceptual generated backend code preview"><div className="bl-code-header"><span><i className="bl-code-dot" /> generated / checkout.ts</span><span>TypeScript</span></div><pre><code><span className="code-muted">01</span> <span className="code-keyword">export async function</span> <span className="code-function">createOrder</span>(request) {'{'}{`\n`}<span className="code-muted">02</span>   <span className="code-keyword">const</span> session = <span className="code-function">validateSession</span>(request.auth);{`\n`}<span className="code-muted">03</span>   <span className="code-keyword">const</span> order = <span className="code-function">orders.create</span>(request.body);{`\n`}<span className="code-muted">04</span>   <span className="code-keyword">return</span> <span className="code-function">response.ok</span>(order);{`\n`}<span className="code-muted">05</span> {'}'}</code></pre><div className="bl-code-footer">Generated code remains inspectable and yours.</div></div>;
}

export default function Home() {
  return <>
    <section className="bl-hero"><div className="container"><div className="bl-hero-copy"><p className="bl-eyebrow"><span className="bl-eyebrow-mark" /> Visual backend engineering</p><h1>Build your backend in a <span>clearer way.</span></h1><p className="bl-hero-lede">Draw the parts of your backend, connect them, and turn the plan into code you can edit.</p><div className="bl-actions"><Link className="bl-button bl-button-primary" href="/waitlist">Join the waitlist <Arrow /></Link><Link className="bl-text-button" href="/contact">Book a call <Arrow /></Link></div><p className="bl-hero-meta"><span className="bl-live-dot" /> BlueLizard is currently in development</p></div><BlueprintVisual /></div></section>

    <section className="bl-section bl-problem" id="problem"><div className="container"><div className="bl-section-heading"><p className="bl-eyebrow">The problem</p><h2>AI writes code. You still have to understand it.</h2><p>As a backend grows, it gets harder to see how all the pieces fit together.</p></div><div className="bl-three-grid"><article><span className="bl-card-index">01</span><h3>Hard to see the whole system</h3><p>Routes, data, permissions, and services live in different places.</p></article><article><span className="bl-card-index">02</span><h3>Hard to change safely</h3><p>A small change can affect more than one part of the app.</p></article><article><span className="bl-card-index">03</span><h3>Hard to trust generated code</h3><p>You need a clear picture before you ship it.</p></article></div></div></section>

    <section className="bl-section bl-surface" id="blueprint"><div className="container"><div className="bl-section-heading bl-section-heading-split"><div><p className="bl-eyebrow">How BlueLizard works</p><h2>Plan it visually. Check the code. Build.</h2></div><p>Use the view that helps you at each step.</p></div><div className="bl-mode-grid"><article><span className="bl-mode-number">01</span><h3>Draw</h3><p>Put your backend parts on a canvas.</p></article><article><span className="bl-mode-number">02</span><h3>Review</h3><p>Open the code and make changes.</p></article><article><span className="bl-mode-number">03</span><h3>Build</h3><p>Turn the plan into a working backend.</p></article></div></div></section>

    <section className="bl-section bl-preview-section"><div className="container"><div className="bl-section-heading"><p className="bl-eyebrow">Product preview</p><h2>A simple view of your backend.</h2><p>See how a request moves through your app.</p></div><BlueprintVisual /><p className="bl-caption">Conceptual product preview. BlueLizard is currently in development.</p></div></section>

    <section className="bl-section bl-capabilities" id="features"><div className="container"><div className="bl-section-heading"><p className="bl-eyebrow">What you can do</p><h2>Everything in one place.</h2></div><div className="bl-capability-grid">{capabilities.map(([number, title, description]) => <article key={number}><span className="bl-card-index">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>

    <section className="bl-section bl-ownership"><div className="container bl-split"><div><p className="bl-eyebrow">Your code stays yours</p><h2>You still own the code.</h2><p>BlueLizard is a visual way to work. It should never hide the code or lock your project inside the tool.</p><div className="bl-principles"><span>01&nbsp; See the code</span><span>02&nbsp; Change the code</span><span>03&nbsp; Keep the project</span></div></div><CodePreview /></div></section>

    <section className="bl-section bl-compare" id="how-it-works"><div className="container"><div className="bl-section-heading"><p className="bl-eyebrow">Why BlueLizard</p><h2>More control than no-code. More structure than a blank code editor.</h2><p>See the plan, edit the code, and keep building the way you want.</p></div><div className="bl-three-grid bl-difference-grid"><article><span className="bl-card-index">01</span><h3>See the plan</h3><p>Understand how the pieces connect before you change them.</p></article><article><span className="bl-card-index">02</span><h3>Edit the code</h3><p>Work with real backend code, not a closed black box.</p></article><article><span className="bl-card-index">03</span><h3>Keep your options</h3><p>Use your own logic, tools, and infrastructure.</p></article></div></div></section>

    <section className="bl-section bl-founders" id="about"><div className="container"><div className="bl-section-heading bl-section-heading-split"><div><p className="bl-eyebrow">The team</p><h2>We’re building BlueLizard.</h2></div><p>BlueLizard is being built by Armaan Watts and Swaraj Puppalwar.</p></div><div className="bl-founder-grid"><article><div className="bl-founder-image"><Image src="/founders/armaan-watts.png" alt="Armaan Watts" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="bl-founder-meta"><div><h3>Armaan Watts</h3><p>Founder &amp; CEO</p></div><a href="https://www.linkedin.com/in/armaanwatts/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div></article><article><div className="bl-founder-image"><Image src="/founders/swaraj-puppalwar.png" alt="Swaraj Puppalwar" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="bl-founder-meta"><div><h3>Swaraj Puppalwar</h3><p>Founder &amp; CTO</p></div><a href="https://www.linkedin.com/in/swaraj-puppalwar/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div></article></div></div></section>

    <section className="bl-cta" id="waitlist-signup"><div className="container bl-cta-inner"><p className="bl-eyebrow">Early access</p><h2>See what we’re building.</h2><p>Join the waitlist for updates and early access.</p><Link className="bl-button bl-button-light" href="/waitlist">Join the waitlist <Arrow /></Link><Link className="bl-cta-secondary" href="/contact">Book a call <Arrow /></Link></div></section>
  </>;
}
