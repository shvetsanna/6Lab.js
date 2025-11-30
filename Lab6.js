'use strict';

// PIPE — виконує функції по черзі
function pipe(...fns) {
    return function (value) {
        for (let i = 0; i < fns.length; i++) {
            value = fns[i](value);
        }
        return value;
    };
}

const t1 = x => x * 2;
const t2 = x => x + 3;
const t3 = x => x - 5;

const p = pipe(t1, t2, t3);
console.log("PIPE:", p(4));


// COMPOSE — виконує функції справа наліво
function compose(...fns) {
    return function (value) {
        for (let i = fns.length - 1; i >= 0; i--) {
            value = fns[i](value);
        }
        return value;
    };
}

const c1 = x => x + 10;
const c2 = x => x / 2;

const c = compose(c2, c1);
console.log("COMPOSE:", c(8));


// COMPOSE SAFE — те саме, але з try/catch
function composeSafe(...fns) {
    const handlers = [];

    function run(value) {
        try {
            for (let i = fns.length - 1; i >= 0; i--) {
                value = fns[i](value);
            }
            return value;
        } catch (err) {
            for (let h of handlers) h(err);
            return null;
        }
    }

    run.on = function (event, handler) {
        if (event === "error") handlers.push(handler);
    };

    return run;
}

const s1 = x => JSON.parse(x);
const s2 = obj => obj.data;
const s3 = text => text.toUpperCase();

const safe = composeSafe(s3, s2, s1);

safe.on("error", (e) => {
    console.log("SAFE error:", e.message);
});

console.log("SAFE:", safe('{"data":"hello"}'));
console.log("SAFE:", safe("wrong json"));