// 1. All possible knight moves
const knightOffsets = [
  [2, 1], [2, -1], [-2, 1], [-2, -1],
  [1, 2], [1, -2], [-1, 2], [-1, -2],
];

// 2. Check if a move is within the 8x8 chessboard
function isValidMove(x, y) {
  return x >= 0 && x < 8 && y >= 0 && y < 8;
}

// 3. Generate valid moves from a position
function getValidMoves([x, y]) {
  const moves = [];
  for (let [dx, dy] of knightOffsets) {
    const newX = x + dx;
    const newY = y + dy;
    if (isValidMove(newX, newY)) {
      moves.push([newX, newY]);
    }
  }
  return moves;
}

// 4. BFS to find shortest path
function knightMoves(start, end) {
  const queue = [[start, [start]]];
  const visited = new Set([JSON.stringify(start)]);

  while (queue.length > 0) {
    const [position, path] = queue.shift();

    if (position[0] === end[0] && position[1] === end[1]) {
      printPath(path);
      return path;
    }

    for (let move of getValidMoves(position)) {
      const key = JSON.stringify(move);
      if (!visited.has(key)) {
        visited.add(key);
        queue.push([move, [...path, move]]);
      }
    }
  }
}

// 5. Print the path nicely
function printPath(path) {
  console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
  path.forEach(pos => console.log(pos));
}

knightMoves([0, 1], [7, 7]);
