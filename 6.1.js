const pipe = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new TypeError('Усі аргументи pipe мають бути функціями');
    }
  }
  return (x) => fns.reduce((value, fn) => fn(value), x);
};

module.exports = { pipe };
