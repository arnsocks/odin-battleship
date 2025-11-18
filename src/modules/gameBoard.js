import Ship from './ship';
import {SHIPS, BOARD_SIZE} from './constants';

export default class Gameboard{

  constructor() {
    this._board = new Array(BOARD_SIZE)
      .fill()
      .map(() => Array(BOARD_SIZE).fill('empty'));

    this._fleet = new Array(SHIPS.length).fill(null);
  }

  autoPlaceShips() {// place each ship
  }

  placeShip(ship, [col, row], axis) {

  }

  get board() {
    return this._board;
  }

}