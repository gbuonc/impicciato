export function tilesFromHiddenWord(hiddenWord) {
  return hiddenWord.map((letter) => Boolean(letter.visible));
}

export function moveFrom(tiles, index, dir) {
  const walkTo = index + dir;
  if (walkTo >= 0 && walkTo < tiles.length && tiles[walkTo]) {
    return { kind: 'walk', to: walkTo };
  }

  const jumpTo = index + dir * 2;
  const gap = index + dir;
  if (
    gap >= 0 &&
    gap < tiles.length &&
    !tiles[gap] &&
    jumpTo >= 0 &&
    jumpTo < tiles.length &&
    tiles[jumpTo]
  ) {
    return { kind: 'jump', to: jumpTo };
  }

  return { kind: 'block', to: index };
}

export function reachableTiles(tiles, start) {
  if (!tiles[start]) return [];
  const seen = new Set([start]);
  const queue = [start];
  while (queue.length) {
    const current = queue.shift();
    [-1, 1].forEach((dir) => {
      const move = moveFrom(tiles, current, dir);
      if (move.kind !== 'block' && !seen.has(move.to)) {
        seen.add(move.to);
        queue.push(move.to);
      }
    });
  }
  return Array.from(seen).sort((a, b) => a - b);
}
