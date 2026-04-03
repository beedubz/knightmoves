//main function
function knightMoves(start, end) {
  if (
    start[0] < 0 ||
    start[0] > 7 ||
    start[1] < 0 ||
    start[1] > 7 ||
    end[0] < 0 ||
    end[0] > 7 ||
    end[1] < 0 ||
    end[1] > 7
  ) {
    return "Error: Coordinates must be between 0 and 7!";
  }

  //Initialize our queue with the starting square
  let queue = [createMove(start, null, 0)];
  let pastMoves = [start];

  // Take the first move out of the front of the queue
  while (queue.length > 0) {
    let currentMove = queue.shift();

    let x = currentMove.coordinate[0];
    let y = currentMove.coordinate[1];

    //did we reach the target?

    if (x === end[0] && y === end[1]) {
      return findShortestPath(currentMove);
    }

    const possibleMoves = [
      [x + 1, y + 2],
      [x + 1, y - 2],
      [x - 1, y - 2],
      [x - 1, y + 2],
      [x + 2, y + 1],
      [x + 2, y - 1],
      [x - 2, y - 1],
      [x - 2, y + 1],
    ];

    let legalMoves = checkBounds(possibleMoves);

    legalMoves = checkRepeats(legalMoves, pastMoves);

    legalMoves.forEach((coord) => {
      pastMoves.push(coord);

      const nextMove = createMove(coord, currentMove, currentMove.round + 1);
      queue.push(nextMove);
    });
  }
}

function checkBounds(array) {
  return array.filter((coordinate) => {
    let x = coordinate[0];
    let y = coordinate[1];

    return x >= 0 && x <= 7 && y >= 0 && y <= 7;
  });
}

function checkRepeats(legalMoves, pastMoves) {
  return legalMoves.filter((potentialMove) => {
    const isRepeat = pastMoves.some((pastMove) => {
      return (
        pastMove[0] === potentialMove[0] && pastMove[1] === potentialMove[1]
      );
    });
    return !isRepeat;
  });
}

const createMove = (coordinate, parent, currentRound) => {
  return { coordinate, parent, round: currentRound };
};

function findShortestPath(endMove) {
  let path = [];
  let current = endMove;

  while (current !== null) {
    path.unshift(current.coordinate);
    current = current.parent;
  }

  console.log(`You made it in ${path.length - 1} moves! Here's your path:`);
  path.forEach((pos) => console.log(pos));

  return path;
}

knightMoves([1, 3], [6, 5]);
