const canvasSketch = require('canvas-sketch');

const settings = {
  dimensions: [ 1080, 1080 ]
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = 'black';
    context.strokeStyle = 'white';
    context.fillRect(0, 0, width, height);
    context.lineWidth = width * 0.006;

    let w = width * 0.10;
    let h = height * 0.10;
    let gap = width * 0.03;
    const ix = width * 0.17;
    const iy = height * 0.17;

    let x , y

    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 5; j++) {
        x = ix + (w + gap) * i;
        y = iy + (h + gap) * j;
        context.beginPath();
        context.rect(x, y, w, h);
        context.stroke();
 
        if (Math.random() > 0.5) {
          context.beginPath();
          context.arc(x + w / 2, y + h / 2, gap * 1.5, 0, 2 * Math.PI);
          context.stroke();
        }
      }
    }
  };
};

canvasSketch(sketch, settings);
