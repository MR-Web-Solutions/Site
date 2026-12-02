const hero = document.querySelector('.hero');
if (hero) {
  hero.querySelector('.eyebrow').textContent = 'Websites, systems and support for growing businesses';
  hero.querySelector('h1').innerHTML = 'Get more customers. Save time. <em>Run your business better.</em>';
  hero.querySelector('p').textContent = 'We build professional websites, booking and business systems, customer tools and automations for businesses that want to look credible, work faster and grow.';
  hero.querySelector('.hero-actions .button').innerHTML = 'Tell us what you need →';
  hero.querySelector('.hero-actions .button').href = 'contact.html';
  hero.querySelector('.hero-actions .button.alt').textContent = 'See how we can help';
  hero.querySelector('.trust').innerHTML = '<span><b>Clear pricing</b>before we begin</span><span><b>Built for</b>your business</span><span><b>Support</b>when you need it</span>';
}
const heading = document.querySelector('.section-heading');
if (heading) {
  heading.querySelector('.eyebrow').textContent = 'What we can build for you';
  heading.querySelector('h2').textContent = 'Tell us the problem. We will build the right solution.';
  heading.querySelector('p').textContent = 'Whether you need a website that brings in enquiries, a system that keeps your work organised or automation that cuts down admin, we can help.';
}
const cards = [
  ['I need a better website', 'A professional website that helps customers understand, trust and contact your business.', 'services.html#web-development'],
  ['I need to organise my business', 'Booking, customer, inventory and reporting systems that bring daily work into one place.', 'services.html#business-systems'],
  ['I need a customer tool', 'Digital menus, loyalty programmes, online ordering and practical customer experiences.', 'services.html#digital-solutions'],
  ['I need to save time', 'Automations and integrations that remove repetitive admin and keep platforms connected.', 'services.html#automation-integration'],
  ['I need ongoing technical help', 'Practical maintenance and support for your website, system or digital platform.', 'services.html#technical-support']
];
document.querySelectorAll('.services-overview .card').forEach((card, index) => {
  const [title, copy, href] = cards[index];
  card.querySelector('h3').textContent = title;
  card.querySelector('p').textContent = copy;
  card.querySelector('a').href = href;
  card.querySelector('a').textContent = 'Find out more →';
});
