(function () {
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s) }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)) };
  $('#yr').textContent = new Date().getFullYear();
  function tick() { $('#clock').textContent = new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata', hour12: true }).toLowerCase() }
  tick(); setInterval(tick, 30000);
  var root = document.documentElement;
  function toast(t) { var el = $('#toast'); el.textContent = t; el.classList.add('show'); setTimeout(function () { el.classList.remove('show') }, 1800) }
  $('#theme').onclick = function () { var t = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = t; try { localStorage.setItem('theme-v3', t) } catch (e) { } var m = $('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#231f1a' : '#f3f1ed' };
  $('#copy').onclick = function () { if (navigator.clipboard) navigator.clipboard.writeText('chandani.mourya.dev@gmail.com').then(function () { toast('Email copied') }, function () { toast('Press Ctrl+C to copy') }); else toast('Press Ctrl+C to copy') };

  var wire = '<svg class="wire" viewBox="0 0 320 200" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="304" height="26" rx="4"/><circle cx="24" cy="21" r="5"/><path d="M200 21h28M240 21h28M278 21h22"/><rect x="8" y="46" width="190" height="86" rx="4"/><path d="M22 66h110M22 82h150M22 98h90"/><rect x="22" y="110" width="52" height="14" rx="7" style="stroke:var(--tomato)"/><rect x="210" y="46" width="102" height="86" rx="4"/><path d="M222 100l22-24 18 16 14-10 24 22" style="stroke:var(--tomato)"/><rect x="8" y="144" width="96" height="48" rx="4"/><rect x="112" y="144" width="96" height="48" rx="4"/><rect x="216" y="144" width="96" height="48" rx="4"/></svg>';
  var P = [
    { t: 'Mourya Hospitality Catering', k: 'Client, live', live: 1, c: 'client', img: 'media/demos/catering.jpg', p: 'Live website for a Mumbai caterer: menus, gallery and event booking, with a CMS the owner edits.', s: ['Angular', 'Sanity', 'Express'], a: [['Website', 'https://mouryahospitality.netlify.app/'], ['Details', 'projects/mourya-hospitality-catering.html']] },
    { t: 'Medical Report Explainer', k: 'My project', c: 'mine', img: 'media/demos/medical-report-explainer.jpg', p: 'Explains lab reports in plain words, using only a trusted medical library. 326 tests.', s: ['React', 'Node.js', 'AI'], a: [['Details', 'projects/medical-report-explainer.html'], ['Source', 'https://github.com/ChandaniM/MedicalReportExplainer']] },
    { t: 'BudgetWise', k: 'My project', c: 'mine', img: 'media/demos/budgetwise.jpg', p: 'Budget planner with an AI that answers only from your own records.', s: ['React', 'Express', 'Prisma'], a: [['Details', 'projects/budgetwise.html'], ['Source', 'https://github.com/ChandaniM/budget-planner']] },
    { t: 'Finance Tracker', k: 'Built by my AI team', c: 'ai', img: 'media/demos/finance-tracker.jpg', p: 'Salary, spending and investments in one place, built by seven AI agents.', s: ['Python', 'Django', 'AI agents'], a: [['Details', 'projects/finance-tracker.html'], ['Source', 'https://github.com/ChandaniM/ai-built-finance-tracker-v1']] },
    { t: 'Uphar Gift Shop', k: 'Client, live', live: 1, c: 'client', p: 'Online gift store with an admin panel and sales ledger the owner uses daily.', s: ['React', 'TypeScript'], a: [['Website', 'https://upharthegiftshop.netlify.app/'], ['Details', 'projects/uphar-gift-shop.html']] },
    { t: 'Organization Management and RBAC', k: 'My project', c: 'mine', p: 'Multi-tenant workspace with role-based access, audit logs and queues.', s: ['React', 'Node.js', 'MongoDB'], a: [['Details', 'projects/organization-management-rbac.html'], ['Source', 'https://github.com/ChandaniM/rbac-organization-frontend']] },
    { t: 'Software Factory', k: 'Built by my AI team', c: 'ai', p: 'My AI development team: seven agents, with me approving each step.', s: ['Claude Code', 'Workflows'], a: [['Details', 'projects/software-factory.html']] },
    { t: 'Luxury Events and Weddings Portal', k: 'Client, concept', c: 'client', p: 'Concept site for a luxury events and weddings brand, with three themed sub-sites.', s: ['React', 'TypeScript', 'Sanity'], a: [['Details', 'projects/luxury-events-portal.html']] }
  ];
  $('#grid').innerHTML = P.map(function (p) { return '<article class="card rv" data-c="' + p.c + '"><div class="shot">' + (p.img ? '<img src="' + p.img + '" alt="Screenshot of ' + p.t + '" loading="lazy" width="1280" height="800">' : wire) + '</div><div class="cbody"><span class="kind mono' + (p.live ? ' live' : '') + '">' + p.k + '</span><h3>' + p.t + '</h3><p>' + p.p + '</p><div class="foot"><ul class="tags">' + p.s.map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ul><div class="acts">' + p.a.map(function (a) { var ext = /^http/.test(a[1]); return '<a class="btn sm" href="' + a[1] + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + a[0] + (ext ? ' ↗' : '') + '</a>' }).join('') + '</div></div></div></article>' }).join('');
  $$('.tabs button').forEach(function (b) {
    b.onclick = function () {
      $$('.tabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b) });
      var f = b.dataset.f; $$('.card').forEach(function (e) { e.classList.toggle('hide', f !== 'all' && e.dataset.c !== f) });
    }
  });

  // contact form (EmailJS, same account as before)
  var EJ = { key: "_mVsGaH3y7ZsWd0xb", service: "service_illukxu", tpl: "template_avlvnf4" };
  var form = $('#cform'), fm = $('#fmsg');
  function showMsg(t, ok) { fm.textContent = t; fm.className = 'msg show ' + (ok ? 'ok' : 'err') }
  $$('#intent input').forEach(function (r) { r.onchange = function () { $('#projfields').classList.toggle('show', r.value === 'Freelance Project' && r.checked) } });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); fm.className = 'msg';
    var v = { name: $('#name').value.trim(), email: $('#email').value.trim(), phone: $('#phone').value.trim(), message: $('#message').value.trim(), intent: ($('#intent input:checked') || {}).value || 'Other', budget: $('#budget').value, timeline: $('#timeline').value };
    var bad = { 'f-name': !v.name, 'f-email': !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email), 'f-phone': !!v.phone && (/[^0-9+\s().-]/.test(v.phone) || v.phone.replace(/\D/g, '').length < 7 || v.phone.replace(/\D/g, '').length > 15), 'f-msg': v.message.length < 5 };
    var any = false; Object.keys(bad).forEach(function (id) { $('#' + id).classList.toggle('bad', bad[id]); if (bad[id]) any = true });
    if (any) { var first = $('.bad input, .bad textarea'); if (first) first.focus(); return }
    if ($('#company').value) { form.reset(); showMsg('Thanks! Your message was sent.', true); return }
    if (typeof emailjs === 'undefined') { showMsg('Could not load the mail service. Please email me directly instead.', false); return }
    var btn = $('#send'); btn.disabled = true; btn.firstChild.textContent = 'Sending… ';
    var proj = v.intent === 'Freelance Project';
    var subject = 'New inquiry - ' + v.intent + ' from ' + v.name;
    var body = 'New inquiry from your portfolio\n\nName: ' + v.name + '\nEmail: ' + v.email + '\nPhone: ' + (v.phone || 'Not provided') + '\nAbout: ' + v.intent + (proj ? '\nBudget: ' + (v.budget || 'Not specified') + '\nTimeline: ' + (v.timeline || 'Not specified') : '') + '\n\nMessage:\n' + v.message;
    emailjs.init({ publicKey: EJ.key });
    emailjs.send(EJ.service, EJ.tpl, { subject: subject, title: subject, message: body, from_name: v.name, reply_to: v.email, user_email: v.email, phone: v.phone || 'Not Provided', intent: v.intent, budget: proj ? (v.budget || 'Not specified') : 'Not specified', timeline: proj ? (v.timeline || 'Not specified') : 'Not specified' }, { publicKey: EJ.key })
      .then(function () { showMsg("Thanks " + v.name.split(' ')[0] + "! Your message is on its way. I'll reply soon.", true); form.reset(); $('#projfields').classList.add('show') },
        function () { showMsg('Sorry, that did not send. Please try again, or email me directly.', false) })
      .then(function () { btn.disabled = false; btn.firstChild.textContent = 'Send message ' });
  });

  // reveal on scroll, and the dock highlights where you are
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }) }, { threshold: .06 });
  $$('.rv').forEach(function (el) { io.observe(el) });
  function inView() { $$('.rv:not(.in)').forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight * .97) el.classList.add('in') }) }
  function dockState() { var w = $('#work').getBoundingClientRect(); var inWork = w.top < innerHeight * .5 && w.bottom > innerHeight * .3; $('#d-work').classList.toggle('on', inWork); $('#d-home').classList.toggle('on', !inWork) }
  function onScroll() { inView(); dockState() }
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  setTimeout(function () { if (!$$('.rv.in').length) $$('.rv').forEach(function (el) { el.classList.add('in') }) }, 900);
})();
