/* Loading the pictures in img/. */
'use strict';

const PICTURES =
  'cl1 cl2 cl3 cl4 cl5 far isle_a isle_b hero people town_pumparm town_doors indoor_marisol indoor_marisol_front indoor_netloft indoor_netloft_front inside_kitchen inside_library inside_bedroom inside_greenhouse inside_workshop inside_storeroom decor items plants crate stall_shut stall_open tarp indoor_hut pip wild cl6 cl7 cl8 moon reeds1 reeds2 lily1 lily2 lily3'
    .split(' ')
    .concat(
      Object.keys(BOAT_ART.at),
      TOWN_ART.harbour.order.map(q => q[0]),
      TOWN_ART.gullrest.order.map(q => q[0]),
      TOWN_ART.shell.order.map(q => q[0]),
      Object.keys(TOWN_ART.harbour.parts).map(n => 'town_' + n),
      Object.keys(TOWN_ART.gullrest.parts).map(n => 'town_gull_' + n),
      Object.keys(TOWN_ART.shell.parts).map(n => 'town_shell_' + n),
    );
const images = {};
let picturesLoaded = 0;
const loadPicture = n =>
  new Promise((ok, no) => {
    const i = new Image();
    i.onload = () => {
      images[n] = i;
      $('load').querySelector('i').style.width = (++picturesLoaded / PICTURES.length) * 100 + '%';
      ok();
    };
    i.onerror = () => no(n);
    i.src = `img/${n}.webp`;
  });
