/* POST: the page of the mailbox, to look at. Two leaves: "To do", what is open now, and "Letters", every letter that was ever opened, by sender.
   It knows nothing of the game: whoever opens it hands over two functions, so that the page is right again after every touch.

     POST.show({ letters, todo, tab })
       letters() -> newest first: [{ k: its name, from: a row of SENDERS or somebody of the town, day: or null if nobody wrote it down,
                    text: '<p>…</p>', sig: who signs, coins: what lay in it }]
       todo()    -> { now: the sentence of the star, today: [short lines], fresh: are there notes on the board he has not read,
                    notes: [{ k: item, n: how many, id: who, where: '', left: '', pay }] (null: no board yet), asks: [{ ask, hint }] }
     POST.read(letter, answer)  one letter alone, with its answer on the plank: for the moment it is opened
     POST.sheet(letter)         only its paper */
'use strict';
const POST = (() => {
  /* who writes without a face on the quay: a stamp of their own. pic: an item, or 'sg …' for a sign; ink: the colour of the stamp */
  const SENDERS = {
    wren: { name: 'Grandpa', pic: 'feather', ink: '#3f7f79' },
    penny: { name: 'Penny', pic: 'sg sailing', ink: '#d9a13a' },
    bottle: { name: 'Bottles', one: 'From the sea', pic: 'bottle', ink: '#5b88b4' },
  };
  const who = id => SENDERS[id] || { name: FRIENDS.name(id), face: id, ink: '#b9574e' },
    one = id => who(id).one || who(id).name;
  /* z: how wide the picture on it is */
  function stamp(id, z = 26) {
    const q = who(id),
      pic = q.face
        ? `<canvas data-face="${q.face}" width="${z * 3}" height="${z * 3}" style="width:${z}px;height:${z}px"></canvas>`
        : q.pic.startsWith('sg')
          ? `<i class="${q.pic}" style="--z:${z}px"></i>`
          : DAY.icon(q.pic, z);
    return `<span class="stamp" style="--stamp:${q.ink}"><span>${pic}</span></span>`;
  }
  const plain = html =>
    html
      .replace(/<[^>]*>/g, ' ')
      .replace(/[“”]/g, '')
      .trim();

  const sheet = l =>
    `<article class="letter ${SENDERS[l.from] ? l.from : 'town'}"><header>${l.day ? `<span class="mark"><b>Day</b>${l.day}</span>` : ''}${stamp(l.from, 34)}</header>${l.text}${l.sig ? `<p class="sig">${l.sig}</p>` : ''}${l.coins ? `<p class="need ok">${DAY.icon('coin', 24)} +${l.coins}</p>` : ''}</article>`;

  function letters(all) {
    if (!all.length) return '<p class="quote">No letters yet. When the yellow flag is up, one is waiting.</p>';
    const from = [...new Set([...Object.keys(SENDERS), ...all.map(l => l.from)])].filter(id => all.some(l => l.from === id)), // always in this order
      f = from.includes(DAY.chosen('mail from')) ? DAY.chosen('mail from') : 'all',
      L = f === 'all' ? all : all.filter(l => l.from === f),
      on = L.find(l => l.k === DAY.chosen('mail')) || L[0],
      chip = (k, s, n) => `<button data-a="from ${k}" class="${k === f ? 'on' : ''}" aria-pressed="${k === f}">${s}<small>${n}</small></button>`; // prettier-ignore
    return `${from.length > 1 ? `<div class="senders">${chip('all', 'All', all.length)}${from.map(k => chip(k, who(k).name, all.filter(l => l.from === k).length)).join('')}</div>` : ''}<div class="mail"><div class="envs">${L.map(
      l =>
        `<button data-a="pick ${l.k}" class="env${l === on ? ' on' : ''}">${stamp(l.from)}<span><b>${one(l.from)}</b>${l.day ? `<small>Day ${l.day}</small>` : ''}<em>${plain(l.text)}</em></span></button>`,
    ).join('')}</div>${sheet(on)}</div>`;
  }

  function todo({ now, today = [], fresh, notes, asks = [] }) {
    const has = o => DAY.has(o.k) >= o.n,
      row = o =>
        `<li class="${has(o) ? 'have' : ''}">${DAY.icon(o.k, 34)}<div><b>For ${FRIENDS.name(o.id)}</b><small>${o.where}</small></div><div class="count"><b>${has(o) ? 'Ready' : `${DAY.has(o.k)}/${o.n}`}</b><small>${o.left}</small></div><span class="coin">${DAY.icon('coin', 18)}${o.pay}</span></li>`;
    const wonder = asks.length
      ? `<h3>Still wondering</h3><ul class="wonder">${asks.map(q => `<li><b>${q.ask}</b>${q.hint ? `<small>${q.hint}</small>` : ''}</li>`).join('')}</ul>`
      : '';
    return `<div class="pages todo"><div><h3>Now</h3><p class="now">${DAY.icon('star', 30)}${now}</p>${
      today.length ? `<h3>Aboard today</h3><ul>${today.map(s => `<li>${s}</li>`).join('')}</ul>` : ''
    }</div><div>${
      notes
        ? `<h3>From the board</h3><ul class="wait errands">${[...notes]
            .sort((a, b) => has(b) - has(a))
            .map(row)
            .join(
              '',
            )}${fresh ? `<li class="fresh">${DAY.icon('star', 34)}<div><b>New notes</b><small>On the board, on the square</small></div></li>` : ''}</ul>${notes.length || fresh ? '' : '<p class="quote">Nobody asks for anything today.</p>'}`
        : ''
    }${wonder}</div></div>`;
  }

  function show(q) {
    const T = () => [
        ['todo', 'To do'],
        ['letters', 'Letters'],
      ],
      tab = q.tab || 'todo';
    DAY.choose('mail tab', tab); // every visit opens on what is most useful now
    DAY.choose('mail from', 'all');
    DAY.choose('mail', '');
    DAY.panel(
      'mail',
      () =>
        `<h2>Mailbox ${DAY.tabs('mail', T())}</h2>${DAY.tab('mail', T()) === 'letters' ? letters(q.letters()) : todo(q.todo())}`,
      (a, k) => void (a === 'from' && DAY.choose('mail from', k)),
    );
  }
  /* the moment a letter is opened: only the letter, and one answer */
  const read = (l, answer) => DAY.open(`<h2>${l.from === 'bottle' ? 'A letter in a bottle' : `A letter from ${one(l.from)}`}</h2>${sheet(l)}`, null, answer); // prettier-ignore
  return { SENDERS, show, read, sheet, stamp };
})();
