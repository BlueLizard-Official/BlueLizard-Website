import Image from "next/image";
import Link from "next/link";
import { SITE_DESCRIPTION, SITE_TITLE } from "./lib/metadata";

export const metadata = { title: { absolute: SITE_TITLE }, description: SITE_DESCRIPTION };

const capabilities = [
  ["01", "Visual blueprint editor", "Map backend architecture and business logic through interconnected nodes."],
  ["02", "API design", "Model routes, inputs, outputs, validation, and service behaviour in one place."],
  ["03", "Data and databases", "Represent models, relationships, queries, and persistence flows visually."],
  ["04", "Auth and services", "Connect identity, permissions, external services, and application logic."],
  ["05", "Native code generation", "Compile visual blueprints into real, portable backend source code."],
  ["06", "AI and MCP integration", "Give AI agents structured access to backend architecture and logic."],
] as const;

const comparison = [
  ["Visual interface", "—", "—", "—", "✓"],
  ["Real backend code", "Limited", "✓", "Variable", "✓"],
  ["Backend architecture focus", "Variable", "Variable", "Workflow-focused", "✓"],
  ["Custom logic and extensions", "Variable", "✓", "Variable", "Designed for it"],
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
    <section className="bl-hero"><div className="container"><div className="bl-hero-copy"><p className="bl-eyebrow"><span className="bl-eyebrow-mark" /> Visual backend engineering</p><h1>Build backends visually. <span>Keep the code.</span></h1><p className="bl-hero-lede">BlueLizard helps developers design APIs, databases, business logic, and services through visual blueprints that compile into real, maintainable backend applications.</p><div className="bl-actions"><Link className="bl-button bl-button-primary" href="/waitlist">Join the waitlist <Arrow /></Link><Link className="bl-text-button" href="/contact">Book a call <Arrow /></Link></div><p className="bl-hero-meta"><span className="bl-live-dot" /> BlueLizard is currently in development</p></div><BlueprintVisual /></div></section>

    <section className="bl-section bl-problem" id="problem"><div className="container"><div className="bl-section-heading"><p className="bl-eyebrow">The problem</p><h2>AI can write code quickly. It still needs a model of the system.</h2><p>Architecture, business logic, data flow, authentication, and infrastructure are still difficult to reason about when they are scattered across files, tools, and prompts.</p></div><div className="bl-three-grid"><article><span className="bl-card-index">01</span><h3>Architecture gets scattered</h3><p>Important decisions disappear across files, tools, and conversations.</p></article><article><span className="bl-card-index">02</span><h3>Generated code needs supervision</h3><p>Fast output does not automatically create a system that is understandable or maintainable.</p></article><article><span className="bl-card-index">03</span><h3>Visual tools can remove control</h3><p>Simpler interfaces often come at the cost of flexibility and code ownership.</p></article></div></div></section>

    <section className="bl-section bl-surface" id="blueprint"><div className="container"><div className="bl-section-heading bl-section-heading-split"><div><p className="bl-eyebrow">One backend. Three ways to work.</p><h2>A shared system for visual, textual, and programmatic engineering.</h2></div><p>BlueLizard is being designed to make architecture visible without hiding implementation.</p></div><div className="bl-mode-grid"><article><span className="bl-mode-number">01</span><h3>Visual</h3><p>Connect backend components through blueprints.</p></article><article><span className="bl-mode-number">02</span><h3>Textual</h3><p>Inspect and refine the generated source code.</p></article><article><span className="bl-mode-number">03</span><h3>Programmatic</h3><p>Extend the system with custom logic, functions, and nodes.</p></article></div></div></section>

    <section className="bl-section bl-preview-section"><div className="container"><div className="bl-section-heading"><p className="bl-eyebrow">Product preview</p><h2>See the system before you ship it.</h2><p>A conceptual view of how backend architecture, data, services, and AI context could share one visual surface.</p></div><BlueprintVisual /><p className="bl-caption">Conceptual product preview. BlueLizard is currently in development.</p></div></section>

    <section className="bl-section bl-capabilities" id="features"><div className="container"><div className="bl-section-heading"><p className="bl-eyebrow">Core capabilities</p><h2>The building blocks of backend engineering.</h2></div><div className="bl-capability-grid">{capabilities.map(([number, title, description]) => <article key={number}><span className="bl-card-index">{number}</span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>

    <section className="bl-section bl-ownership"><div className="container bl-split"><div><p className="bl-eyebrow">Code ownership</p><h2>Visual does not have to mean locked in.</h2><p>BlueLizard is being designed around portable, inspectable backend code. Visual blueprints should make systems easier to understand—not hide how they work.</p><div className="bl-principles"><span>01&nbsp; Inspect the generated code</span><span>02&nbsp; Extend the system with custom logic</span><span>03&nbsp; Retain ownership of the application</span></div></div><CodePreview /></div></section>

    <section className="bl-section bl-compare" id="how-it-works"><div className="container"><div className="bl-section-heading"><p className="bl-eyebrow">The position</p><h2>Not another way to avoid engineering.</h2><p>BlueLizard sits between visual control and real code ownership.</p></div><div className="bl-table-wrap"><table><thead><tr><th>Capability</th><th>No-code</th><th>AI code generator</th><th>Workflow tool</th><th>BlueLizard</th></tr></thead><tbody>{comparison.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={cell}>{cell}</th> : <td key={cell} className={index === 4 ? "bl-table-highlight" : undefined}>{cell}</td>)}</tr>)}</tbody></table></div><p className="bl-caption">Positioning model, not an independent market benchmark.</p></div></section>

    <section className="bl-section bl-founders" id="about"><div className="container"><div className="bl-section-heading bl-section-heading-split"><div><p className="bl-eyebrow">The people behind BlueLizard</p><h2>Built by people who like understanding how systems work.</h2></div><p>BlueLizard is being shaped by its founding team as a new interface for backend engineering.</p></div><div className="bl-founder-grid"><article><div className="bl-founder-image"><Image src="/founders/armaan-watts.png" alt="Armaan Watts" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="bl-founder-meta"><div><h3>Armaan Watts</h3><p>Founder &amp; CEO</p></div><a href="https://www.linkedin.com/in/armaanwatts/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div></article><article><div className="bl-founder-image"><Image src="/founders/swaraj-puppalwar.png" alt="Swaraj Puppalwar" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="bl-founder-meta"><div><h3>Swaraj Puppalwar</h3><p>Founder &amp; CTO</p></div><a href="https://www.linkedin.com/in/swaraj-puppalwar/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a></div></article></div></div></section>

    <section className="bl-cta" id="waitlist-signup"><div className="container bl-cta-inner"><p className="bl-eyebrow">Early access</p><h2>Be early to a new way of building backends.</h2><p>Join the BlueLizard waitlist for product updates, early access information, and development progress.</p><Link className="bl-button bl-button-light" href="/waitlist">Join the waitlist <Arrow /></Link><Link className="bl-cta-secondary" href="/contact">Building something complex? Book a call <Arrow /></Link></div></section>
  </>;
}
