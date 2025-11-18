class Rover {
  constructor(x, y, direccion) {
    this.x = x;
    this.y = y;
    this.direccion = direccion;
    this.direcciones = ['N', 'E', 'S', 'W'];
  }

  girarIzquierda() {
    const indiceActual = this.direcciones.indexOf(this.direccion);
    this.direccion = this.direcciones[(indiceActual - 1 + 4) % 4];
  }

  girarDerecha() {
    const indiceActual = this.direcciones.indexOf(this.direccion);
    this.direccion = this.direcciones[(indiceActual + 1) % 4];
  }

  mover() {
    const movimientos = {
      'N': { x: 0, y: 1 },
      'E': { x: 1, y: 0 },
      'S': { x: 0, y: -1 },
      'W': { x: -1, y: 0 }
    };
    
    const delta = movimientos[this.direccion];
    this.x += delta.x;
    this.y += delta.y;
  }

  ejecutarComandos(comandos) {
    for (let comando of comandos) {
      if (comando === 'L') this.girarIzquierda();
      if (comando === 'R') this.girarDerecha();
      if (comando === 'M') this.mover();
    }
  }

  obtenerPosicion() {
    return `${this.x} ${this.y} ${this.direccion}`;
  }
}

module.exports = Rover;

