const pricingSection = document.createElement('section');
pricingSection.className = 'section solution-pricing';
pricingSection.id = 'beyond-website-development';
pricingSection.innerHTML = `
  <div class="container">
    <div class="section-heading"><div class="eyebrow">Custom technology solutions</div><h2>Beyond Website Development</h2><p>Need something more than a website? We develop custom business systems, digital tools and automated workflows. Every solution is scoped around your requirements, with transparent implementation and ongoing support pricing.</p></div>
    <div class="solution-grid">
      <article class="solution-card"><h3>Business Systems</h3><table class="solution-table"><thead><tr><th>Service</th><th>Implementation</th><th>Support</th></tr></thead><tbody><tr><td>Basic Booking System</td><td>From R4,500</td><td>From R350/mo</td></tr><tr><td>CRM System</td><td>From R6,500</td><td>From R550/mo</td></tr><tr><td>Inventory Management</td><td>From R7,500</td><td>From R650/mo</td></tr><tr><td>Business Dashboard</td><td>From R5,500</td><td>From R450/mo</td></tr><tr><td>Custom Business Platform</td><td>Custom quote</td><td>Custom quote</td></tr></tbody></table></article>
      <article class="solution-card"><h3>Digital Solutions</h3><table class="solution-table"><thead><tr><th>Service</th><th>Implementation</th><th>Support</th></tr></thead><tbody><tr><td>Digital Menu</td><td>From R2,500</td><td>From R250/mo</td></tr><tr><td>Digital Loyalty Programme</td><td>From R5,500</td><td>From R450/mo</td></tr><tr><td>Online Ordering System</td><td>From R6,500</td><td>From R550/mo</td></tr><tr><td>Digital Registration System</td><td>From R3,500</td><td>From R350/mo</td></tr><tr><td>Interactive Digital Tool</td><td>From R1,500</td><td>From R250/mo</td></tr></tbody></table></article>
      <article class="solution-card"><h3>Automation &amp; Integration</h3><table class="solution-table"><thead><tr><th>Service</th><th>Implementation</th><th>Support</th></tr></thead><tbody><tr><td>Basic Workflow Automation</td><td>From R1,500</td><td>From R250/mo</td></tr><tr><td>Email Automation</td><td>From R1,500</td><td>From R250/mo</td></tr><tr><td>Payment Integration</td><td>From R1,000</td><td>From R250/mo</td></tr><tr><td>WhatsApp Integration</td><td>From R2,500</td><td>From R350/mo</td></tr><tr><td>Multiple System Integration</td><td>Custom quote</td><td>Custom quote</td></tr></tbody></table></article>
      <article class="solution-card"><h3>Technical Support &amp; Maintenance</h3><p>Support for business systems and digital platforms beyond ordinary Website Care.</p><table class="solution-table"><thead><tr><th>Service</th><th>Monthly support</th></tr></thead><tbody><tr><td>Basic Application Support</td><td>From R350/month</td></tr><tr><td>Business System Support</td><td>From R650/month</td></tr><tr><td>Advanced Platform Support</td><td>From R1,250/month</td></tr></tbody></table></article>
    </div>
    <p class="solution-note"><strong>How pricing works:</strong> implementation is the once-off cost to build, configure or integrate a solution. Monthly support covers agreed ongoing maintenance and support; its precise scope is confirmed in your quotation. Hosting, domains, payment-provider transaction fees, WhatsApp messaging, API usage and software subscriptions are separate third-party costs where applicable.<br><br>All starting prices are estimates. Final quotations are based on functionality, complexity and requirements. Third-party subscriptions, transaction fees and external service charges are quoted separately where applicable.</p>
    <div class="cta-wrap" style="margin-top:32px"><div><div class="eyebrow">Have a specific system in mind?</div><h2>Tell us what you want to build.</h2></div><a class="button" href="contact.html">Get a tailored quotation →</a></div>
  </div>`;
document.querySelector('.refresh-section')?.before(pricingSection);
document.title = 'Packaging & Pricing | MR Web Solutions';
const packageHero = document.querySelector('.page-hero');
if (packageHero) {
  packageHero.querySelector('.eyebrow').textContent = 'Packaging & Pricing';
  packageHero.querySelector('h1').textContent = 'Clear options. Clear pricing.';
  packageHero.querySelector('p').textContent = 'Choose a website package or explore a tailored system, digital tool, automation or support solution for your business.';
}
