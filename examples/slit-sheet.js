var maker = require('../index.js');

function line(a, b) {
  return new maker.paths.Line(a, b);
}

var slot = {
  name: 'slot',
  model: {
    paths: {
      a: line([0, 0], [6, 0]),
      b: new maker.paths.Arc([6, 2], 2, -90, 0),
      c: line([8, 2], [8, 7])
    }
  }
};

var lid = {
  name: 'lid',
  model: {
    models: {
      box: new maker.models.Rectangle(10, 4),
      tab: { paths: { a: line([0, 5], [7, 5]) } }
    }
  }
};

var spur = {
  name: 'spur',
  model: {
    paths: {
      a: line([0, 0], [6, 0]),
      b: line([6, 0], [6, 4]),
      c: line([6, 4], [0, 4]),
      d: line([0, 4], [0, 0]),
      e: line([6, 0], [10, -1])
    }
  }
};

var pair = {
  name: 'pair',
  model: {
    paths: {
      a: line([0, 0], [3, 0]),
      b: line([3, 0], [3, 5]),
      c: new maker.paths.Arc([10, 0], 2, 0, 180),
      d: line([8, 0], [8, -3])
    }
  }
};

function show(spec) {
  if (typeof maker.measure.leadSpan !== 'function') {
    console.log(spec.name + ' lead missing');
    return;
  }
  console.log(spec.name + ' ' + maker.measure.leadSpan(spec.model));
}

show(slot);
show(lid);
show(spur);
show(pair);
