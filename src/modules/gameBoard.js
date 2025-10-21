export default class Gameboard{

  constructor() {
    this._board = new Array(10)
      .fill()
      .map(() => Array(10).fill(null));
  }

  get board() {
    return this._board;
  }

}