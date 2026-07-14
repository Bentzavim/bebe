// SILVERMOOR — 3x5 bitmap pixel font.
// Each glyph is 5 rows; each row is a 3-bit number (leftmost pixel = bit 4>>... bit 2).
'use strict';

const FONT = {
  'A':[2,5,7,5,5],'B':[6,5,6,5,6],'C':[3,4,4,4,3],'D':[6,5,5,5,6],
  'E':[7,4,6,4,7],'F':[7,4,6,4,4],'G':[3,4,5,5,3],'H':[5,5,7,5,5],
  'I':[7,2,2,2,7],'J':[1,1,1,5,2],'K':[5,5,6,5,5],'L':[4,4,4,4,7],
  'M':[5,7,7,5,5],'N':[6,5,5,5,5],'O':[2,5,5,5,2],'P':[6,5,6,4,4],
  'Q':[2,5,5,3,1],'R':[6,5,6,5,5],'S':[3,4,2,1,6],'T':[7,2,2,2,2],
  'U':[5,5,5,5,7],'V':[5,5,5,5,2],'W':[5,5,7,7,5],'X':[5,5,2,5,5],
  'Y':[5,5,2,2,2],'Z':[7,1,2,4,7],
  '0':[7,5,5,5,7],'1':[2,6,2,2,7],'2':[6,1,2,4,7],'3':[6,1,2,1,6],
  '4':[5,5,7,1,1],'5':[7,4,6,1,6],'6':[3,4,6,5,2],'7':[7,1,2,2,2],
  '8':[2,5,2,5,2],'9':[2,5,3,1,6],
  '.':[0,0,0,0,2],',':[0,0,0,2,4],'!':[2,2,2,0,2],'?':[6,1,2,0,2],
  ':':[0,2,0,2,0],'-':[0,0,7,0,0],"'":[2,4,0,0,0],'/':[1,1,2,4,4],
  '(':[1,2,2,2,1],')':[4,2,2,2,4],'+':[0,2,7,2,0],'*':[0,5,2,5,0],
  '>':[4,2,1,2,4],'<':[1,2,4,2,1],'$':[3,6,2,3,6],'%':[5,1,2,4,5],
  '"':[5,5,0,0,0],'&':[2,5,2,5,3],'~':[0,0,0,0,0],' ':[0,0,0,0,0],
};
// '~' renders as a blank (used as a spacer that still advances).

const FONT_W = 4; // 3px glyph + 1px spacing
const FONT_H = 6;

function drawText(ctx, str, x, y, color) {
  ctx.fillStyle = color || '#283040';
  str = String(str).toUpperCase();
  let cx = x;
  for (let i = 0; i < str.length; i++) {
    const g = FONT[str[i]];
    if (g) {
      for (let r = 0; r < 5; r++) {
        const bits = g[r];
        if (bits & 4) ctx.fillRect(cx,     y + r, 1, 1);
        if (bits & 2) ctx.fillRect(cx + 1, y + r, 1, 1);
        if (bits & 1) ctx.fillRect(cx + 2, y + r, 1, 1);
      }
    }
    cx += FONT_W;
  }
  return cx;
}

function textWidth(str) { return String(str).length * FONT_W; }
