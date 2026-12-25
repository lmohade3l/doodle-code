// function once(fn) {
//         let called = false;
//         let result: any;

//         return function (...args) {
//                 if (!called) {
//                         called = true;
//                         result = fn.apply(this, args)
//                 }

//                 return result
//         }
// }

function once<T, Args extends unknown[], R>(
  fn: (this: T, ...args: Args) => R
): (this: T, ...args: Args) => R {
  let called = false;
  let result: R;

  return function (this: T, ...args: Args): R {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }

    return result;
  };
}

function once2<T extends (...args: any[]) => any>(fn: T) {
  let called = false;
  let result: ReturnType<T>;

  return function (
    this: ThisParameterType<T>,
    ...args: Parameters<T>
  ): ReturnType<T> {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }

    return result;
  };
}