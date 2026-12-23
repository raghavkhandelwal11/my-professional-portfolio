import assert from "node:assert/strict";
import { test } from "node:test";
import { AT, createNet, learn, presetLine, restart, run, SAMPLES, sampleX, WEIGHTS } from "../lib/net.ts";

const STEPS = 2400;
const train = (net = createNet(), line = presetLine("pulse")) => {
  for (let i = 0; i < STEPS; i++) learn(net, line);
  return net;
};

for (const name of ["pulse", "wave", "step"] as const)
  test(`learns the ${name} from several starting points`, () => {
    for (const seed of [0, 1, 2, 3]) {
      const { miss } = train(createNet(seed), presetLine(name));
      assert.ok(miss < 0.025, `seed ${seed} still misses by ${(miss * 100).toFixed(1)}%`);
    }
  });

test("moves from one line to the next without starting over", () => {
  const net = train();
  restart(net);
  assert.ok(train(net, presetLine("step")).miss < 0.03);
});

test("backpropagation agrees with measured slopes", () => {
  const net = createNet(5);
  const line = presetLine("wave");
  const loss = () => {
    let s = 0;
    for (let i = 0; i < SAMPLES; i++) s += (run(net, sampleX(i)) - line[i]!) ** 2;
    return s / SAMPLES;
  };
  const before = net.p.slice();
  learn(net, line);
  net.p.set(before);
  for (const i of [AT.w1 + 3, AT.b1 + 7, AT.w2 + 50, AT.b2 + 2, AT.w3 + 9, AT.b3]) {
    const h = 1e-5;
    net.p[i] = before[i]! + h;
    const up = loss();
    net.p[i] = before[i]! - h;
    const down = loss();
    net.p[i] = before[i]!;
    assert.ok(Math.abs((up - down) / (2 * h) - net.grad[i]!) < 1e-6, `weight ${i}`);
  }
});

test("the page's count of weights is right", () => assert.equal(WEIGHTS, 193));

test("a wild scribble never breaks it", () => {
  const net = train(createNet(), Float64Array.from({ length: SAMPLES }, (_, i) => (i % 2 ? 1 : -1)));
  assert.ok(net.p.every(Number.isFinite));
});
