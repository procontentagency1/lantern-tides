/* The rule of this game: nothing is only decoration. Every thing must answer a touch. */
'use strict';
const { test, REPAIRED } = require('./helpers');
test(
  'things',
  async t => {
    for (const i of await t.eval(() => Object.keys(game.DECOR.THINGS))) {
      const e = await t.eval(async i => {
        const D = game.DECOR,
          r = game.ship.rooms.find(r => r.t === 'library'),
          o = { i, x: 150, y: 0 },
          toast = document.getElementById('toast'),
          modal = document.getElementById('modal');
        game.player.room = r;
        game.player.y = 591;
        game.world.hour = 12;
        D.list(r).push(o);
        toast.textContent = '';
        modal.hidden = true;
        try {
          const d = D.doing(r, o);
          await d.f();
        } catch (x) {
          return x.message;
        } finally {
          await new Promise(r => setTimeout(r, 60));
          D.list(r).splice(D.list(r).indexOf(o), 1);
          if (game.arranging) game.setArrange(false);
          HERO.cancel();
          modal.hidden = true;
        }
        return D.THINGS[i].do ? '' : 'has nothing to do';
      }, i);
      t.ok(!e, `${i} ${e}`);
    }
  },
  { save: REPAIRED },
);
