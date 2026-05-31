const canvasSketch = require('canvas-sketch');

const settings = {
  dimensions: [ 2048, 2048 ]
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = 'white';
    context.fillRect(0, 0, width, height);

    let gap = width * 0.05

    context.beginPath()
    context.lineWidth = 40;
    for (let i = 1; i < 5; i++) {
      context.rect((200 * i), 50, 100, 100)
      for (let j = 0; j < 5; j++){
      context.rect( 200,(200 * i), 100, 100)
      }
    }
    context.stroke()
  };
};

canvasSketch(sketch, settings);
