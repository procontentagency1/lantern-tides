/* Small helpers and what kind of device this is. World units are the pixels of the reference picture (1600 x 898); ship-local x equals picture x. */
'use strict';

const $ = id => document.getElementById(id);
const canvas = $('game');
let ctx = canvas.getContext('2d'); // the sheet that is painted on now (js/draw.js)
const touch = matchMedia('(pointer: coarse)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SANDBOX = new URLSearchParams(location.search).has('sandbox'); // js/sandbox.js
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v),
  lerp = (a, b, t) => a + (b - a) * t;
