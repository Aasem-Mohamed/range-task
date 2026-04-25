// Implementation with Iterators
function numberSequence(start, end, step = 1) {
  let current = start;

  return {
    [Symbol.iterator]() {
      return this;
    },
    next() {
      if (current < end) {
        const value = current;
        current += step;
        return { value: value, done: false };
      }
      return { value: undefined, done: true };
    },
  };
}

// Implementation with a function generator
function* generateSequence(start, end, step = 1) {
  for (let i = start; i < end; i += step) {
    yield i;
  }
}

module.exports = { numberSequence, generateSequence };
