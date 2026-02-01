import { expect } from "chai";
import * as calc from "../calculator.js";

describe('Calculator', () => {
  describe('add', () => {
    it('add(5, 2) → 7', () => expect(calc.add(5, 2)).to.equal(7));
    it('add(5, 2) → 8 (fail)', () => expect(calc.add(5, 2)).to.equal(8));
  });

  describe('sub', () => {
    it('sub(5, 2) → 3', () => expect(calc.sub(5, 2)).to.equal(3));
    it('sub(5, 2) → 5 (fail)', () => expect(calc.sub(5, 2)).to.equal(5));
  });

  describe('mul', () => {
    it('mul(5, 2) → 10', () => expect(calc.mul(5, 2)).to.equal(10));
    it('mul(5, 2) → 12 (fail)', () => expect(calc.mul(5, 2)).to.equal(12));
  });

  describe('div', () => {
    it('div(10, 2) → 5', () => expect(calc.div(10, 2)).to.equal(5));
    it('div(10, 2) → 2 (fail)', () => expect(calc.div(10, 2)).to.equal(2));
  });
});