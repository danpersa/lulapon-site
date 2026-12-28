// Lulapon's website. What people pick (problems, habits, flowers) lives in the variables below until the
// page is closed. It is never sent, stored, logged or put in an address. Only the form's own fields go to Brevo.
(() => {
  'use strict';
  const $ = (s, from = document) => from.querySelector(s);
  const $$ = (s, from = document) => [...from.querySelectorAll(s)];
  const NS = 'http://www.w3.org/2000/svg';
  document.documentElement.classList.add('js');

  /* ---------- The egg ---------- */
  const PROBLEMS = {
    head: { t: 'calm', habit: 'Write down 3 good things', says: 'Shh. Let’s give it three nice things to hold.', fill: '#3EC9A7', ink: '#1F8A70', d: 'M-7 7A5.5 5.5 0 0 1 -7 -4A7.5 7.5 0 0 1 7 -4A5.5 5.5 0 0 1 7 7Z' },
    tired: { t: 'rested', habit: 'Get up at your wake‑up time', says: 'Not earlier. Just the same time each day.', fill: '#9D8DF1', ink: '#6F5FD0', d: 'M4 -10A11 11 0 1 0 10 5A9 9 0 0 1 4 -10Z' },
    piles: { t: 'clearmind', habit: 'Tidy up for 5 minutes', says: 'One corner. The rest can wait.', fill: '#FFF6D6', ink: '#B07A00', d: 'M0 -12L3.3 -4L11.5 -3.6L5 1.6L7.2 9.6L0 5L-7.2 9.6L-5 1.6L-11.5 -3.6L-3.3 -4Z' },
    body: { t: 'sturdy', habit: 'Drink water right after waking', says: 'You first. Then the coffee.', fill: '#7CC56C', ink: '#4B8F3C', d: 'M-10 9C-12 -5 1 -12 11 -10C12 2 4 11 -10 9Z' },
    alone: { t: 'warmth', habit: 'Send one check‑in message', says: 'Two words are enough. I’ll wait here.', fill: '#E86F9A', ink: '#B8436F', d: 'M0 10C-8 4 -11 0 -11 -4A5.7 5.7 0 0 1 0 -7A5.7 5.7 0 0 1 11 -4C11 0 8 4 0 10Z' },
    sit: { t: 'bounce', habit: 'Move fast for 1 minute, 3 times', says: 'One minute. In socks is fine.', fill: 'none', ink: '#F0704A', width: 5.5, d: 'M-11 5Q-6 -11 0 4Q5 -9 11 5' }
  };
  // Each of the three answers has six places of its own, so a new one never moves the others.
  const PLACES = [
    [[118, 90], [80, 143], [57, 62], [154, 160], [119, 30], [89, 192]],
    [[44, 99], [118, 126], [154, 92], [96, 63], [53, 175], [130, 192]],
    [[82, 103], [159, 126], [41, 138], [142, 60], [113, 161], [79, 31]]
  ];
  const CRACKS = ['', 'M33 124l14 -8 11 10 13 -11', 'M33 124l14 -8 11 10 13 -11 13 11 13 -12 13 11', 'M33 124l14 -8 11 10 13 -11 13 11 13 -12 13 11 13 -10 13 9 12 -8 13 8 6 -4'];
  const MOST = PLACES.length;
  const TICKED = ['', 'It wobbled! Did you see that?', 'The crack is getting longer…', 'So close! The rest happens in the app.'];
  const KNOCKS = ['Knock, knock. Something knocked back!', 'Shh. It’s napping in there.', 'Nice try! It only hatches in the app.'];

  const picks = [];
  const done = new Set();
  let knocks = 0;
  let moves = 0;

  const eggs = $$('[data-egg]').map((svg) => ({ svg, spots: $('[data-spots]', svg), shown: [], example: $('[data-spots]', svg).innerHTML }));

  function spotsOf(id, place) {
    const mark = PROBLEMS[id];
    const group = document.createElementNS(NS, 'g');
    PLACES[place].forEach(([x, y], i) => {
      const at = document.createElementNS(NS, 'g');
      at.setAttribute('transform', `translate(${x} ${y}) rotate(${(i * 37) % 44 - 22}) scale(1.08)`);
      const path = document.createElementNS(NS, 'path');
      const look = { class: `spot d${i}`, d: mark.d, fill: mark.fill, stroke: mark.ink, 'stroke-width': mark.width ?? 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
      for (const name in look) path.setAttribute(name, look[name]);
      at.append(path);
      group.append(at);
    });
    return group;
  }

  // Paints only what changed, so spots that stay don't pop in again.
  function paint(egg) {
    if (egg.svg.dataset.egg === 'some' && !picks.length) {
      if (egg.shown.length) egg.spots.innerHTML = egg.example;
      egg.shown = [];
      return;
    }
    if (!egg.shown.length) egg.spots.replaceChildren();
    for (let place = 0; place < MOST; place++) {
      if (egg.shown[place] === picks[place]) continue;
      const old = egg.spots.children[place];
      if (!picks[place]) continue;
      const now = spotsOf(picks[place], place);
      if (old) old.replaceWith(now); else egg.spots.append(now);
    }
    while (egg.spots.children.length > picks.length) egg.spots.lastChild.remove();
    egg.shown = [...picks];
  }

  const says = $('[data-says]');
  const bigEgg = $('[data-big-egg]');
  const habits = $('[data-habits]');

  function say(text, big = false) {
    says.classList.toggle('is-big', big);
    if (says.textContent !== text) says.textContent = text;
  }
  const afterPick = () => picks.length === MOST ? 'That’s a lot to carry. And nobody else has an egg like this one.' : PROBLEMS[picks[picks.length - 1]].says;

  function wobble() {
    moves += 1;
    bigEgg.className = moves % 2 ? 'knock-a' : 'knock-b';
  }

  function habitCard(id) {
    const problem = PROBLEMS[id];
    const card = document.createElement('div');
    card.className = `habit t-${problem.t}`;
    card.dataset.habit = id;
    card.innerHTML = `<span class="ic"><svg width="32" height="32" aria-hidden="true"><use href="#mark-${id}"/></svg></span><span class="name">${problem.habit}</span><button type="button" class="check"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg></button>`;
    $('.check', card).addEventListener('click', () => {
      const on = !done.has(id);
      if (on) done.add(id); else done.delete(id);
      wobble();
      show();
      say(on ? TICKED[cracks()] : afterPick());
    });
    return card;
  }
  const cracks = () => picks.filter((id) => done.has(id)).length;

  function show() {
    const n = cracks();
    for (const button of $$('[data-pick]')) {
      const on = picks.includes(button.dataset.pick);
      button.setAttribute('aria-pressed', on);
      if (!on && picks.length >= MOST) button.setAttribute('aria-disabled', 'true'); else button.removeAttribute('aria-disabled');
    }
    for (const egg of eggs) {
      paint(egg);
      const crack = Number(egg.svg.dataset.cracks ?? n);
      for (const path of $$('[data-crack]', egg.svg)) {
        if (crack) path.setAttribute('d', CRACKS[crack]); else path.removeAttribute('d');
      }
      $('.crack-light', egg.svg).classList.toggle('on', crack === 3);
      if ('whenPainted' in egg.svg.dataset) egg.svg.toggleAttribute('hidden', !picks.length);
    }
    $('.stage').dataset.warm = n;

    $('[data-hint]').hidden = picks.length > 0;
    const title = $('[data-small-title]');
    title.hidden = habits.hidden = !picks.length;
    title.textContent = picks.length > 1 ? 'One small thing for each. Today, one is enough' : 'One small thing for that';
    for (const card of [...habits.children]) if (!picks.includes(card.dataset.habit)) card.remove();
    picks.forEach((id, i) => {
      let card = $(`[data-habit="${id}"]`, habits);
      if (!card) { card = habitCard(id); habits.insertBefore(card, habits.children[i] ?? null); }
      const on = done.has(id);
      card.classList.toggle('is-done', on);
      const check = $('.check', card);
      check.setAttribute('aria-pressed', on);
      check.setAttribute('aria-label', PROBLEMS[id].habit + ', done');
    });

    $('[data-join-lead]').textContent = picks.length ? 'This is your egg, painted with what’s been a lot.' : 'Every egg is painted with what’s been a lot for somebody.';
  }

  for (const button of $$('[data-pick]')) {
    button.addEventListener('click', () => {
      const id = button.dataset.pick;
      const at = picks.indexOf(id);
      if (at < 0 && picks.length >= MOST) return say('Three is plenty for one egg. Tap one to take it off.');
      if (at < 0) picks.push(id); else picks.splice(at, 1);
      if (done.has(id)) wobble();
      show();
      if (picks.length) say(afterPick()); else say('What’s been a lot lately?', true);
    });
  }
  $('[data-knock]').addEventListener('click', () => {
    say(KNOCKS[knocks % KNOCKS.length]);
    knocks += 1;
    wobble();
  });

  /* ---------- The flowers ---------- */
  const MOODS = [
    ['Hard', 'I’m here. We don’t have to do anything today.'],
    ['Low', 'I’m here. Want a calm moment together?'],
    ['Okay', 'Okay is okay. Thanks for telling me.'],
    ['Good', 'Oh, nice! It’s getting cozy in here.'],
    ['Great', 'I’m dancing! You’ll have to imagine it.']
  ];
  const today = $('[data-today]');
  const week = $('[data-week]');
  let plants = 0;
  for (const button of $$('[data-mood]')) {
    button.addEventListener('click', () => {
      const [name, answer] = MOODS[button.dataset.mood];
      for (const other of $$('[data-mood]')) other.setAttribute('aria-pressed', other === button);
      $('[data-mood-says]').textContent = answer;
      $('use', today).setAttribute('href', '#stem-' + name.toLowerCase());
      plants += 1;
      today.setAttribute('class', 'stem ' + (plants % 2 ? 'planted-a' : 'planted-b'));
      week.setAttribute('aria-label', week.getAttribute('aria-label').replace(/today: .*/, 'today: ' + name));
    });
  }

  /* ---------- A gentle day ---------- */
  const gentle = $('[data-gentle-btn]');
  gentle.addEventListener('click', () => {
    for (const text of $$('[data-gentle]')) [text.textContent, text.dataset.gentle] = [text.dataset.gentle, text.textContent];
  });

  /* ---------- The wait list ---------- */
  const forms = $$('[data-waitlist]');
  const NOTE = $('[data-note]').textContent;
  // Set the forms' action in index.html to Brevo's address (README, "Turning the form on") and test mode ends.
  const testing = !/^https:\/\/[^/]+\.sibforms\.com\/serve\//.test(forms[0].action);
  $('[data-test-mode]').hidden = !testing;

  const WORDS = {
    empty: 'Type your email first, then we can keep a place for you.',
    address: 'That email looks unfinished. Is there an @ and a dot?',
    refusedAddress: 'Our mail service doesn’t know that address. Is there a typo in it?',
    offline: 'We can’t reach the wait list right now. Are you online? Your email is still here, so just try again.',
    refused: 'That didn’t work, and it’s not your fault. Try again in a little while, or write to support@lulapon.com.'
  };

  function note(form, text, wrong) {
    $('[data-note]', form).textContent = text;
    const field = $('.field', form);
    if (wrong) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
  }

  // Both forms are one form for the visitor: what is typed or ticked in one shows in the other.
  function share(from) {
    for (const form of forms) {
      if (form !== from) {
        $('.field', form).value = $('.field', from).value;
        $$('.devices input', form).forEach((box, i) => { box.checked = $$('.devices input', from)[i].checked; });
      }
      form.classList.toggle('asks', $('.field', form).value.includes('@') || $$('.devices input', form).some((box) => box.checked));
    }
  }

  // What Brevo says, as seen from our form (brevo/setup.md, "What Brevo answered").
  // Somebody already on the list gets the same answer as everyone else, and the email again.
  function meaningOf(answer) {
    if (answer?.success === true) return 'joined';
    if (answer?.errors && 'EMAIL' in answer.errors) return 'refusedAddress';
    return 'refused';
  }

  async function send(form) {
    if (testing) return pretend($('.field', form).value);
    const body = new URLSearchParams(new FormData(form));
    let response;
    try {
      response = await fetch(form.action + '?isAjax=1', { method: 'POST', body, credentials: 'omit', signal: AbortSignal.timeout?.(15000) });
    } catch {
      return 'offline';
    }
    return meaningOf(await response.json().catch(() => null));
  }

  // Test mode: nothing leaves the page. offline@…, refused@… and wrong@… show the messages.
  async function pretend(email) {
    await new Promise((wait) => setTimeout(wait, 700));
    return { 'offline@': 'offline', 'refused@': 'refused', 'wrong@': 'refusedAddress' }[email.trim().toLowerCase().match(/^[^@]*@/)?.[0]] ?? 'joined';
  }

  let sending = false;
  for (const form of forms) {
    form.noValidate = true;
    const field = $('.field', form);
    const button = $('[type=submit]', form);
    form.addEventListener('input', () => { share(form); forms.forEach((f) => note(f, NOTE)); });
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (sending) return;
      field.value = field.value.trim();
      const email = field.value;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        note(form, email ? WORDS.address : WORDS.empty, true);
        field.focus();
        return;
      }
      sending = true;
      const label = button.textContent;
      button.textContent = 'One moment…';
      button.setAttribute('aria-disabled', 'true');
      const answer = await send(form);
      sending = false;
      button.textContent = label;
      button.removeAttribute('aria-disabled');
      if (answer !== 'joined') {
        note(form, WORDS[answer], answer === 'refusedAddress');
        if (answer === 'refusedAddress') field.focus();
        return;
      }
      for (const place of $$('[data-email]')) place.textContent = email;
      for (const other of forms) { other.reset(); other.hidden = true; }
      for (const card of $$('[data-joined]')) card.hidden = false;
      $('h2,h3', form.nextElementSibling).focus({ preventScroll: true });
      form.nextElementSibling.scrollIntoView({ block: 'nearest' });
    });
  }

  // The browser may have kept what was typed before a reload.
  share(forms.find((form) => $('.field', form).value) ?? forms[0]);
  for (const button of $$('button[disabled]')) button.disabled = false;
  show();
})();
