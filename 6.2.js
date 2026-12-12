const compose = (...fns) => {
  const handlers = [];

  const f = (x) => {
    try {
      return fns.reduceRight((value, fn) => fn(value), x);
    } catch (error) {
      for (const handler of handlers) handler(error);
      return undefined;
    }
  };

  f.on = (name, handler) => {
    if (name === 'error') handlers.push(handler);
  };

  return f;
};

module.exports = { compose };
