import type { WinPattern } from '../types';

const _ = false;
const X = true;

export const ALL_PATTERNS: WinPattern[] = [
  {
    id: 'any_line',
    name: 'Any Line',
    nameAm: 'ማንኛውም መስመር',
    description: 'Complete any row, column, or diagonal',
    mask: [],
  },
  {
    id: 'horizontal',
    name: 'Horizontal Line',
    nameAm: 'አግድም መስመር',
    description: 'Complete any horizontal row',
    mask: [],
  },
  {
    id: 'vertical',
    name: 'Vertical Line',
    nameAm: 'ቁመት መስመር',
    description: 'Complete any vertical column',
    mask: [],
  },
  {
    id: 'diagonal',
    name: 'Diagonal',
    nameAm: 'ሰያፍ',
    description: 'Complete either diagonal line',
    mask: [],
  },
  {
    id: 'corners',
    name: 'Four Corners',
    nameAm: 'አራት ጥግ',
    description: 'Mark all four corner squares',
    mask: [
      [X,_,_,_,X],
      [_,_,_,_,_],
      [_,_,_,_,_],
      [_,_,_,_,_],
      [X,_,_,_,X],
    ],
  },
  {
    id: 'full_house',
    name: 'Full House',
    nameAm: 'ሙሉ ቤት',
    description: 'Mark every square on the card',
    mask: [
      [X,X,X,X,X],
      [X,X,X,X,X],
      [X,X,X,X,X],
      [X,X,X,X,X],
      [X,X,X,X,X],
    ],
  },
  {
    id: 'x_pattern',
    name: 'X Pattern',
    nameAm: 'ኤክስ ቅርጽ',
    description: 'Both diagonals forming an X',
    mask: [
      [X,_,_,_,X],
      [_,X,_,X,_],
      [_,_,X,_,_],
      [_,X,_,X,_],
      [X,_,_,_,X],
    ],
  },
  {
    id: 'plus_pattern',
    name: 'Plus / Cross',
    nameAm: 'ፕላስ ቅርጽ',
    description: 'Middle row and middle column',
    mask: [
      [_,_,X,_,_],
      [_,_,X,_,_],
      [X,X,X,X,X],
      [_,_,X,_,_],
      [_,_,X,_,_],
    ],
  },
  {
    id: 'l_shape',
    name: 'L Shape',
    nameAm: 'ኤል ቅርጽ',
    description: 'Left column and bottom row',
    mask: [
      [X,_,_,_,_],
      [X,_,_,_,_],
      [X,_,_,_,_],
      [X,_,_,_,_],
      [X,X,X,X,X],
    ],
  },
  {
    id: 't_shape',
    name: 'T Shape',
    nameAm: 'ቲ ቅርጽ',
    description: 'Top row and middle column',
    mask: [
      [X,X,X,X,X],
      [_,_,X,_,_],
      [_,_,X,_,_],
      [_,_,X,_,_],
      [_,_,X,_,_],
    ],
  },
  {
    id: 'z_shape',
    name: 'Z Shape',
    nameAm: 'ዜድ ቅርጽ',
    description: 'Top row, diagonal, bottom row',
    mask: [
      [X,X,X,X,X],
      [_,_,_,X,_],
      [_,_,X,_,_],
      [_,X,_,_,_],
      [X,X,X,X,X],
    ],
  },
  {
    id: 'frame',
    name: 'Frame / Border',
    nameAm: 'ክፈፍ',
    description: 'All cells along the border',
    mask: [
      [X,X,X,X,X],
      [X,_,_,_,X],
      [X,_,_,_,X],
      [X,_,_,_,X],
      [X,X,X,X,X],
    ],
  },
  {
    id: 'diamond',
    name: 'Diamond',
    nameAm: 'አልማዝ',
    description: 'Diamond shape in center',
    mask: [
      [_,_,X,_,_],
      [_,X,_,X,_],
      [X,_,_,_,X],
      [_,X,_,X,_],
      [_,_,X,_,_],
    ],
  },
  {
    id: 'arrow',
    name: 'Arrow',
    nameAm: 'ቀስት',
    description: 'Arrow pointing right',
    mask: [
      [X,_,_,_,_],
      [X,X,_,_,_],
      [X,X,X,X,X],
      [X,X,_,_,_],
      [X,_,_,_,_],
    ],
  },
  {
    id: 'stamp',
    name: 'Postage Stamp',
    nameAm: 'ማህተም',
    description: '2×2 block in any corner',
    mask: [],
  },
  {
    id: 'checkered',
    name: 'Checkered',
    nameAm: 'ቼክ ቅርጽ',
    description: 'Alternating checkerboard',
    mask: [
      [X,_,X,_,X],
      [_,X,_,X,_],
      [X,_,X,_,X],
      [_,X,_,X,_],
      [X,_,X,_,X],
    ],
  },
  {
    id: 'double_chevron',
    name: 'Double Chevron',
    nameAm: 'ድርብ ቼቭሮን',
    description: 'Two nested V-shapes pointing down',
    mask: [
      [X,_,_,_,X],
      [_,X,_,X,_],
      [X,_,X,_,X],
      [_,X,_,X,_],
      [_,_,_,_,_],
    ],
  },
  {
    id: 'small_frame',
    name: 'Small Frame',
    nameAm: 'ትንሽ ክፈፍ',
    description: 'Inner 3x3 frame around the center',
    mask: [
      [_,_,_,_,_],
      [_,X,X,X,_],
      [_,X,_,X,_],
      [_,X,X,X,_],
      [_,_,_,_,_],
    ],
  },
  {
    id: 'block_of_9',
    name: 'Block of 9',
    nameAm: 'የ9 ብሎክ',
    description: 'Inner 3x3 filled block',
    mask: [
      [_,_,_,_,_],
      [_,X,X,X,_],
      [_,X,X,X,_],
      [_,X,X,X,_],
      [_,_,_,_,_],
    ],
  },
  {
    id: 'tracks',
    name: 'Tracks / Rails',
    nameAm: 'ሀዲድ',
    description: 'Left column and right column lines',
    mask: [
      [X,_,_,_,X],
      [X,_,_,_,X],
      [X,_,_,_,X],
      [X,_,_,_,X],
      [X,_,_,_,X],
    ],
  },
  {
    id: 'anchor',
    name: 'Anchor',
    nameAm: 'መልህቅ',
    description: 'Anchor shape',
    mask: [
      [_,_,X,_,_],
      [_,_,X,_,_],
      [X,_,X,_,X],
      [X,_,X,_,X],
      [_,X,X,X,_],
    ],
  },
  {
    id: 'heart',
    name: 'Heart',
    nameAm: 'ልብ ቅርጽ',
    description: 'Heart pattern',
    mask: [
      [_,X,_,X,_],
      [X,X,X,X,X],
      [X,X,X,X,X],
      [_,X,X,X,_],
      [_,_,X,_,_],
    ],
  },
  {
    id: 'kite',
    name: 'Kite',
    nameAm: 'ካይት',
    description: 'Diamond with a tail',
    mask: [
      [_,_,X,_,_],
      [_,X,X,X,_],
      [X,X,X,X,X],
      [_,X,_,X,_],
      [_,_,_,_,X],
    ],
  },
];

export function getPattern(id: string): WinPattern {
  return ALL_PATTERNS.find((p) => p.id === id) || ALL_PATTERNS[0];
}

export function getPatternsByIds(ids: string[]): WinPattern[] {
  return ids.map((id) => getPattern(id));
}
