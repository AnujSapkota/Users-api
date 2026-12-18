Predicted Output (initial prediction)

1 sync start
2 sync inside async fn (before first await)
2b sync end
3 nextTick
4 microtask: promise.then
5 microtask: queueMicrotask
5b microtask: after await
6 macrotask: setTimeout 0
7 macrotask: setImmediate

Actual Output

1 sync start
2 sync inside async fn (before first await)
2b sync end
4 microtask: promise.then
5 microtask: queueMicrotask
5b microtask: after await
3 nextTick
6 macrotask: setTimeout 0
7 macrotask: setImmediate

The actual output differed from my initial prediction. In this ES Module execution, Promise microtasks and the async function continuation ran before process.nextTick(). This differs from the commonly observed ordering in a CommonJS main module. The order of setTimeout() and setImmediate() can also vary depending on execution context.