import Gameboard from '../modules/gameBoard'

describe('Gameboard', () => {
  test('Module exists', () => {
    expect(Gameboard).toBeDefined;
  });

  test('Gameboard returns the board state when asked', () => {
    let game = new Gameboard();
    expect(game.board.length).toBe(10); // the game has 10 rows
    for(let row of game.board) {
      expect(row.length).toBe(10); // each row has 10 columns
    }
  });
  test.todo('Gameboard is able to place ships');


  
  test.todo('Gameboard reports if all ships hit');
  
  test.todo('Gameboard calls hit on ships that are hit');
  test.todo('Gameboard does not call hit on ships that are not hit');
  test.todo('Returns ships when asked')
});
