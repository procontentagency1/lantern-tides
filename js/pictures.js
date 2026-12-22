/* Loading the pictures in img/. */
'use strict';

const PICTURES =
  'cl1 cl2 cl3 cl4 cl5 far harbour isle_a isle_b bigtree hull_l hull_m hull_r porch vine pole flag rail_bow rail_greenhouse helm front_kitchen front_library front_bedroom front_greenhouse front_workshop front_storeroom hero ladder nook roof_bedroom inside_kitchen inside_library inside_bedroom inside_greenhouse inside_workshop inside_storeroom decor items plants crate stall_shut stall_open front_kitchen_broken tarp islet_a islet_b pip wild cl6 cl7 cl8 moon reeds1 reeds2 lily1 lily2 lily3'.split(
    ' ',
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
