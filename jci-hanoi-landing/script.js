(function () {
  'use strict';
  var C = window.JCI_CONTENT;
  var $ = function (id) { return document.getElementById(id); };
  var fmtVND = function (n) { return n.toLocaleString('vi-VN') + ' VND'; };

  /* ---------------- helpers to build DOM ---------------- */
  function el(tag, opts) {
    var node = document.createElement(tag);
    opts = opts || {};
    if (opts.class) node.className = opts.class;
    if (opts.text) node.textContent = opts.text;
    if (opts.html) node.innerHTML = opts.html;
    return node;
  }
  function paragraphs(container, lines, opts) {
    opts = opts || {};
    (lines || []).forEach(function (line) {
      container.appendChild(el('p', { text: line, class: opts.class || '' }));
    });
  }

  /* ================= HEADER / NAV ================= */
  function renderNav() {
    var nav = $('mainNav');
    C.nav.forEach(function (item) {
      var a = el('a', { text: item.label });
      a.href = item.href;
      nav.appendChild(a);
    });

    var panel = el('div', { class: 'mobile-nav-panel' });
    panel.id = 'mobileNavPanel';
    C.nav.forEach(function (item) {
      var a = el('a', { text: item.label });
      a.href = item.href;
      panel.appendChild(a);
    });
    var regLink = el('a', { text: 'ĐĂNG KÝ' });
    regLink.href = '#registration';
    regLink.style.color = 'var(--pink-300)';
    panel.appendChild(regLink);
    document.querySelector('.site-header').after(panel);

    var toggle = $('navToggle');
    toggle.addEventListener('click', function () {
      var open = panel.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        panel.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function watchHeaderScroll() {
    var header = $('siteHeader');
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ================= HERO ================= */
  function renderHero() {
    var h = C.hero;
    $('heroEyebrow').textContent = h.eyebrow;
    $('heroHeadline').textContent = h.headline;
    $('heroSubheadline').textContent = h.subheadline;

    var copy = $('heroCopy');
    paragraphs(copy, h.paragraphs);
    var linesWrap = el('div', { class: 'hero-lines' });
    paragraphs(linesWrap, h.lines);
    copy.appendChild(linesWrap);
    paragraphs(copy, h.closingParagraphs);

    var stmt = $('heroKeyStatement');
    paragraphs(stmt, h.keyStatement);

    $('heroMeta').textContent = h.meta;
    $('heroCtaPrimary').textContent = h.ctaPrimary;
    $('heroCtaSecondary').textContent = h.ctaSecondary;
  }

  /* ================= LEGACY STORY ================= */
  function renderLegacy() {
    var l = C.legacy;
    $('legacyEyebrow').textContent = l.eyebrow;
    $('legacyHeadlineA').textContent = l.blockA.headline;
    paragraphs($('legacyBodyA'), l.blockA.body);

    var list = $('legacyListA');
    l.blockA.list.forEach(function (item) {
      list.appendChild(el('li', { text: item }));
    });

    $('legacyClosingTitleA').textContent = l.blockA.closingTitle;
    $('legacyClosingBodyA').textContent = l.blockA.closingBody;

    var statsGrid = $('statsGrid');
    l.stats.forEach(function (s) {
      var tile = el('div', { class: 'stat-tile' });
      tile.appendChild(el('div', { class: 'stat-value', text: s.value }));
      tile.appendChild(el('div', { class: 'stat-label', text: s.label }));
      statsGrid.appendChild(tile);
    });

    var journeyRow = $('journeyRow');
    l.journey.forEach(function (j, i) {
      var card = el('div', { class: 'journey-card' });
      card.appendChild(el('p', { class: 'journey-tag', text: j.tag }));
      card.appendChild(el('p', { class: 'journey-title', text: j.title }));
      card.appendChild(el('p', { class: 'journey-body', text: j.body }));
      journeyRow.appendChild(card);
      if (i < l.journey.length - 1) {
        journeyRow.appendChild(el('div', { class: 'journey-arrow', html: '&#8594;' }));
      }
    });
    $('journeyClosing').textContent = l.journeyClosing;
  }

  /* ================= WHY JOIN ================= */
  function renderWhyJoin() {
    var w = C.whyJoin;
    $('whyHeadline').textContent = w.headline;
    $('whySubtitle').textContent = w.subtitle;

    var grid = $('reasonsGrid');
    w.reasons.forEach(function (r) {
      var card = el('div', { class: 'reason-card' });
      card.appendChild(el('div', { class: 'reason-number', text: r.number }));
      card.appendChild(el('p', { class: 'reason-tag', text: r.tag }));
      card.appendChild(el('h3', { class: 'reason-title', text: r.title }));
      card.appendChild(el('p', { class: 'reason-body', text: r.body }));
      grid.appendChild(card);
    });

    paragraphs($('whyClosing'), w.closing);
  }

  /* ================= AGENDA ================= */
  function renderAgenda() {
    var a = C.agenda;
    $('agendaHeadline').textContent = a.headline;
    $('agendaSubheadline').textContent = a.subheadline;

    var timeline = $('agendaTimeline');
    a.items.forEach(function (item) {
      var row = el('div', { class: 'agenda-item' });
      row.appendChild(el('div', { class: 'agenda-number', text: item.number }));
      var content = el('div');
      content.appendChild(el('p', { class: 'agenda-tag', text: item.tag + (item.time ? ' · ' + item.time : '') }));
      content.appendChild(el('p', { class: 'agenda-title', text: item.title }));
      content.appendChild(el('p', { class: 'agenda-body', text: item.body }));
      row.appendChild(content);
      timeline.appendChild(row);
    });

    var callout = $('passportCallout');
    callout.appendChild(el('h3', { text: a.passport.title }));
    callout.appendChild(el('p', { text: a.passport.body }));
    callout.appendChild(el('span', { class: 'passport-stamp', text: a.passport.finalStamp }));
  }

  /* ================= STORIES ================= */
  function initials(name) {
    return name.split(' ').map(function (p) { return p[0]; }).slice(-2).join('').toUpperCase();
  }

  function renderStories() {
    var s = C.stories;
    $('storiesHeadline').textContent = s.headline;
    $('storiesSubtitle').textContent = s.subtitle;

    var carousel = $('testimonialCarousel');
    var dots = $('carouselDots');
    s.testimonials.forEach(function (t, i) {
      var card = el('div', { class: 'testimonial-card' });
      card.appendChild(el('p', { class: 'testimonial-quote', text: t.quote }));
      var person = el('div', { class: 'testimonial-person' });
      person.appendChild(el('div', { class: 'testimonial-avatar', text: initials(t.name) }));
      var meta = el('div');
      meta.appendChild(el('div', { class: 'testimonial-name', text: t.name }));
      meta.appendChild(el('div', { class: 'testimonial-role', text: t.title + ' · ' + t.org }));
      person.appendChild(meta);
      card.appendChild(person);
      carousel.appendChild(card);

      var dot = el('button', {});
      dot.setAttribute('aria-label', 'Xem testimonial ' + (i + 1));
      dot.addEventListener('click', function () {
        var cardWidth = carousel.children[0].getBoundingClientRect().width + 16;
        carousel.scrollTo({ left: cardWidth * i, behavior: 'smooth' });
      });
      dots.appendChild(dot);
    });

    var updateDots = function () {
      var cardWidth = carousel.children[0].getBoundingClientRect().width + 16;
      var idx = Math.round(carousel.scrollLeft / cardWidth);
      Array.prototype.forEach.call(dots.children, function (d, i) {
        d.classList.toggle('active', i === idx);
      });
    };
    carousel.addEventListener('scroll', function () {
      window.requestAnimationFrame(updateDots);
    }, { passive: true });
    updateDots();

    $('friendsTitle').textContent = s.friendsTitle;
    var strip = $('logoStrip');
    s.friendLogos.forEach(function (name) {
      strip.appendChild(el('span', { class: 'logo-chip', text: name }));
    });
  }

  /* ================= REGISTRATION ================= */
  var selectedTicketKey = null;
  var ticketByKey = {};

  function renderTickets() {
    var r = C.registration;
    $('regHeadline').textContent = r.headline;
    $('regSubtitle').textContent = r.subtitle;
    $('regNote').textContent = r.note;

    var grid = $('ticketGrid');
    r.tickets.forEach(function (ticket) {
      ticketByKey[ticket.key] = ticket;
      var card = el('div', { class: 'ticket-card' });
      card.dataset.ticketKey = ticket.key;
      card.appendChild(el('p', { class: 'ticket-label', text: ticket.label }));

      var itemsWrap = el('div', { class: 'ticket-items' });
      ticket.items.forEach(function (item) {
        var line = el('div', { class: 'ticket-line' });
        line.appendChild(el('span', { text: item.label }));
        line.appendChild(el('span', { text: item.priceLabel, class: item.price === 0 ? 'free' : '' }));
        itemsWrap.appendChild(line);
      });
      card.appendChild(itemsWrap);

      var cta = el('button', { class: 'btn btn-primary btn-block', text: ticket.cta });
      cta.type = 'button';
      cta.addEventListener('click', function () { selectTicket(ticket.key); });
      card.appendChild(cta);

      grid.appendChild(card);
    });
  }

  function selectTicket(key) {
    selectedTicketKey = key;
    document.querySelectorAll('.ticket-card').forEach(function (c) {
      c.classList.toggle('selected', c.dataset.ticketKey === key);
    });
    var radio = document.querySelector('input[name="memberType"][value="' + key + '"]');
    if (radio) {
      radio.checked = true;
      radio.dispatchEvent(new Event('change'));
    }
    $('regForm').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---- Programs checkboxes + live total ---- */
  var CHECKED_PROGRAMS = { legacy_connections: true, legacy_gala: true, after_party: false };

  function renderProgramsForTicket(ticketKey) {
    var wrap = $('programsList');
    wrap.innerHTML = '';
    var ticket = ticketByKey[ticketKey] || ticketByKey[C.registration.tickets[0].key];
    ticket.items.forEach(function (item) {
      var label = el('label', { class: 'checkbox-row' });
      var input = el('input');
      input.type = 'checkbox';
      input.name = 'programs';
      input.value = item.key;
      input.checked = !!CHECKED_PROGRAMS[item.key];
      input.dataset.price = item.price;
      var textWrap = el('span');
      textWrap.appendChild(el('span', { class: 'program-label', text: item.label }));
      textWrap.appendChild(el('span', { class: 'program-price', text: item.priceLabel }));
      label.appendChild(input);
      label.appendChild(textWrap);
      wrap.appendChild(label);
      input.addEventListener('change', updateTotal);
    });
    updateTotal();
  }

  function updateTotal() {
    var total = 0;
    document.querySelectorAll('input[name="programs"]:checked').forEach(function (cb) {
      total += Number(cb.dataset.price) || 0;
    });
    $('totalPrice').textContent = fmtVND(total);
    return total;
  }

  function initMemberTypeRadios() {
    var radios = document.querySelectorAll('input[name="memberType"]');
    radios.forEach(function (radio) {
      radio.addEventListener('change', function () {
        var jciFields = $('jciFields');
        jciFields.hidden = radio.value !== 'jci_member';
        $('selectedTicketLabel').textContent =
          'Hạng vé đã chọn: ' + (ticketByKey[radio.value] ? ticketByKey[radio.value].label : '');
        renderProgramsForTicket(radio.value);
        document.querySelectorAll('.ticket-card').forEach(function (c) {
          c.classList.toggle('selected', c.dataset.ticketKey === radio.value);
        });
      });
    });
    renderProgramsForTicket(C.registration.tickets[0].key);
  }

  /* ---- Form submit ---- */
  function initForm() {
    var form = $('regForm');
    var errorBox = $('formError');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      errorBox.hidden = true;

      var memberType = form.querySelector('input[name="memberType"]:checked');
      var programs = form.querySelectorAll('input[name="programs"]:checked');
      var confirm = form.querySelector('input[name="confirm"]');

      if (!memberType) {
        showError('Vui lòng chọn nhóm của bạn: JCI Member hoặc Non-JCI Member.');
        return;
      }
      if (programs.length === 0) {
        showError('Vui lòng chọn ít nhất 1 chương trình bạn muốn tham dự.');
        return;
      }
      if (!confirm.checked) {
        showError('Vui lòng xác nhận đồng ý với chính sách đăng ký để tiếp tục.');
        return;
      }
      if (!form.checkValidity()) {
        showError('Vui lòng điền đầy đủ các trường bắt buộc (*).');
        form.reportValidity();
        return;
      }

      var data = Object.fromEntries(new FormData(form).entries());
      data.programs = Array.prototype.map.call(programs, function (p) { return p.value; });
      data.total = updateTotal();
      data.submittedAt = new Date().toISOString();

      try {
        var key = 'jci_legacy_registrations';
        var existing = JSON.parse(localStorage.getItem(key) || '[]');
        existing.push(data);
        localStorage.setItem(key, JSON.stringify(existing));
      } catch (err) {
        /* localStorage unavailable — proceed without local persistence */
      }

      showSuccess(data);
    });
  }

  function showError(msg) {
    var box = $('formError');
    box.textContent = msg;
    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function showSuccess(data) {
    $('regForm').hidden = true;
    var s = C.success;
    $('successTitle').textContent = s.title;
    $('successBody').textContent = s.body;
    $('successDate').textContent = s.dateLabel;
    $('successClosing').textContent = s.closing;
    var paymentBtn = $('successPaymentCta');
    if (data.total > 0) {
      paymentBtn.textContent = s.paymentCta;
      paymentBtn.hidden = false;
    }
    $('successState').hidden = false;
    $('successState').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function initRegistrationStatus() {
    var status = C.event.registrationStatus;
    if (status === 'open') return;
    $('regForm').hidden = true;
    var closed = $('closedState');
    closed.hidden = false;
    closed.textContent =
      status === 'soldout'
        ? 'Vé đã hết. Cảm ơn bạn đã quan tâm đến The Legacy Journey — vui lòng theo dõi fanpage để cập nhật thông tin mới nhất.'
        : 'Đăng ký hiện đã đóng. Vui lòng theo dõi các kênh chính thức của JCI Hanoi để biết thêm thông tin.';
  }

  /* ================= FAQ ================= */
  function renderFaq() {
    var list = $('faqList');
    C.faq.forEach(function (item) {
      var wrap = el('div', { class: 'faq-item' });
      var btn = el('button', { class: 'faq-question' });
      btn.type = 'button';
      btn.appendChild(el('span', { text: item.q }));
      btn.appendChild(el('span', { class: 'icon', html: '+' }));
      var answer = el('div', { class: 'faq-answer' });
      var answerInner = el('div', { class: 'faq-answer-inner', text: item.a });
      answer.appendChild(answerInner);

      btn.addEventListener('click', function () {
        var isOpen = wrap.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-answer').style.maxHeight = null;
        });
        if (!isOpen) {
          wrap.classList.add('open');
          answer.style.maxHeight = answerInner.scrollHeight + 20 + 'px';
        }
      });

      wrap.appendChild(btn);
      wrap.appendChild(answer);
      list.appendChild(wrap);
    });

    var contact = C.contact;
    var parts = [];
    if (contact.email) parts.push('Email: ' + contact.email);
    if (contact.phone) parts.push('Hotline: ' + contact.phone);
    if (contact.fanpage) parts.push('Fanpage: ' + contact.fanpage);
    $('faqContact').textContent = parts.length
      ? parts.join(' · ')
      : 'Thông tin liên hệ BTC sẽ được cập nhật sớm.';
  }

  /* ================= FINAL CTA ================= */
  function renderFinalCta() {
    var f = C.finalCta;
    $('finalEyebrow').textContent = f.eyebrow;
    $('finalHeadline').innerHTML = f.headline.join('<br>');
    paragraphs($('finalBody'), f.body);
    paragraphs($('finalClosing'), f.closing);
    $('finalCtaBtn').textContent = f.cta;
  }

  /* ================= FOOTER ================= */
  function renderFooter() {
    $('footerMeta').textContent = C.event.dateLabel + ' · ' + C.event.location;
  }

  /* ================= INIT ================= */
  function init() {
    renderNav();
    watchHeaderScroll();
    renderHero();
    renderLegacy();
    renderWhyJoin();
    renderAgenda();
    renderStories();
    renderTickets();
    initMemberTypeRadios();
    initForm();
    initRegistrationStatus();
    renderFaq();
    renderFinalCta();
    renderFooter();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
