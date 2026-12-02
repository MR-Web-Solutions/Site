const path = window.location.pathname;
if (path.endsWith('contact.html')) {
  const panel = document.querySelector('.contact-panel');
  panel.querySelector('h2').textContent = 'Tell us what is getting in your way.';
  panel.querySelector('p').textContent = 'You do not need to know the technical answer. Tell us what you want to improve—getting customers, managing bookings, reducing admin or supporting an existing platform—and we will help you choose the right solution.';
  const best = panel.querySelectorAll('.contact-item')[2];
  best.innerHTML = '<small>We can help with</small>Websites, business systems, customer tools, automation, integrations and ongoing technical support.';
  document.querySelector('.contact-form .eyebrow').textContent = 'Start a conversation';
  document.querySelector('.contact-form h2').textContent = 'What would you like to improve?';
  document.querySelector('#message').placeholder = 'For example: “I need a website that gets more enquiries”, “I need a booking system”, or “I want to reduce manual admin.”';
  const select = document.querySelector('#service');
  [['Business system', 'A booking, CRM, inventory or business system'], ['Digital solution', 'A customer tool, menu, loyalty programme or ordering system'], ['Automation or integration', 'Automation, WhatsApp, payments or connecting systems'], ['Technical support', 'Support for an existing website, system or platform']].forEach(([value, label]) => {
    if (![...select.options].some(option => option.value === value)) select.add(new Option(label, value), 5);
  });
}
if (path.endsWith('about.html')) {
  document.querySelector('.page-hero h1').textContent = 'Technology that makes business easier.';
  document.querySelector('.page-hero p').textContent = 'We help businesses get customers, reduce admin and deliver a better experience through practical digital solutions.';
  const promise = document.querySelectorAll('.section-heading')[1];
  if (promise) { promise.querySelector('h2').textContent = 'A good digital solution should make work easier.'; promise.querySelector('p').textContent = 'We build websites, business systems, customer tools and automations that solve real business problems—not technology for technology’s sake.'; }
}
if (path.endsWith('faq.html')) {
  document.querySelector('.page-hero p').textContent = 'Answers about websites, business systems, digital tools, automation and ongoing support.';
  const list = document.querySelector('.faq-list');
  if (list && !document.querySelector('#scope-faq')) {
    const item = document.createElement('details'); item.className = 'faq-item'; item.id = 'scope-faq';
    item.innerHTML = '<summary>Do you only build websites?</summary><p>No. We also build business systems, customer-facing digital tools, integrations and automations, and provide technical support. We will recommend a solution based on the problem you want to solve.</p>';
    list.append(item);
  }
}
