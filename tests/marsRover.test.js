const Rover = require('../src/marsRover');

describe('Mars Rover - Prueba Completa', () => {
  test('Rover 1: debe terminar en 1 3 N', () => {
    const rover = new Rover(1, 2, 'N');
    rover.ejecutarComandos('LMLMLMLMM');
    expect(rover.obtenerPosicion()).toBe('1 3 N');
  });

  test('Rover 2: debe terminar en 5 1 E', () => {
    const rover = new Rover(3, 3, 'E');
    rover.ejecutarComandos('MMRMMRMRRM');
    expect(rover.obtenerPosicion()).toBe('5 1 E');
  });
});
