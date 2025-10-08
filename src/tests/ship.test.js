import Ship from '../modules/ship'

describe('Ship', () => {
  test('L2 ship not sunk on 0 hits', () => {
    let ship = new Ship(2);
    expect(ship.isSunk()).toBe(false);
  }),

  test('L2 ship not sunk on 1 hit', () => {
    let ship = new Ship(2);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
  }),

  test('L2 ship is sunk on 2 hits', () => {
    let ship = new Ship(2);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  })

  test('L4 ship in sunk on 4 hits', () => {
    let ship = new Ship(4);
    for (let i= 0; i< 4; i++) {
      ship.hit();
    }
    expect(ship.isSunk()).toBe(true);
  })
})