const prompt = require('prompt-sync')({ sigint: true });

const hat = '^';
const hole = 'O';
const fieldCharacter = '░';
const pathCharacter = '*';

class Field {
  constructor(field) {
    this.field = field;
    this.playerX = 0;
    this.playerY = 0;
  }

  print() {
    const displayString = this.field.map(row => row.join('')).join('\n');
    console.log(displayString);
  }

  playGame() {
    let playing = true;
    while (playing) {
      this.print();
      const move = prompt('Which way? (u = up, d = down, l = left, r = right): ').toLowerCase();

      switch (move) {
        case 'u':
          this.playerX -= 1;
          break;
        case 'd':
          this.playerX += 1;
          break;
        case 'l':
          this.playerY -= 1;
          break;
        case 'r':
          this.playerY += 1;
          break;
        default:
          console.log('Invalid input. Use u, d, l, or r.');
          continue;
      }

      if (this.playerX < 0 || this.playerX >= this.field.length ||
          this.playerY < 0 || this.playerY >= this.field[0].length) {
        console.log('You went out of bounds! Game over.');
        playing = false;
        break;
      }

      const currentTile = this.field[this.playerX][this.playerY];
      if (currentTile === hole) {
        console.log('You fell into a hole! Game over.');
        playing = false;
        break;
      } else if (currentTile === hat) {
        console.log('🎉 You found your hat! You win!');
        playing = false;
        break;
      }

      this.field[this.playerX][this.playerY] = pathCharacter;
    }
  }

  static generateField(height, width, holePercentage = 0.2) {
    const field = [];
    for (let i = 0; i < height; i++) {
      const row = [];
      for (let j = 0; j < width; j++) {
        const random = Math.random();
        row.push(random < holePercentage ? hole : fieldCharacter);
      }
      field.push(row);
    }

    const hatX = Math.floor(Math.random() * height);
    const hatY = Math.floor(Math.random() * width);
    field[hatX][hatY] = hat;
    field[0][0] = pathCharacter;

    return field;
  }
}

const myField = new Field(Field.generateField(5, 5, 0.3));
myField.playGame();
