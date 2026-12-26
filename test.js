'use strict';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const isNotEven = require('./');

describe('isNotEven', () => {
  it('returns true for odd integers and false for even integers', () => {
    assert.equal(isNotEven(0), false);
    assert.equal(isNotEven(-0), false);
    assert.equal(isNotEven(2), false);
    assert.equal(isNotEven(-2), false);
    assert.equal(isNotEven(9007199254740990), false);
    assert.equal(isNotEven(-9007199254740990), false);

    assert.equal(isNotEven(1), true);
    assert.equal(isNotEven(3), true);
    assert.equal(isNotEven(-1), true);
    assert.equal(isNotEven(-3), true);
    assert.equal(isNotEven(1.0e0), true);
    assert.equal(isNotEven(9007199254740991), true);
    assert.equal(isNotEven(-9007199254740991), true);
  });

  it('works with numeric strings', () => {
    assert.equal(isNotEven('0'), false);
    assert.equal(isNotEven('-0'), false);
    assert.equal(isNotEven('2'), false);
    assert.equal(isNotEven('-2'), false);
    assert.equal(isNotEven(' 2 '), false);

    assert.equal(isNotEven('1'), true);
    assert.equal(isNotEven('-1'), true);
    assert.equal(isNotEven('3'), true);
    assert.equal(isNotEven('-3'), true);
    assert.equal(isNotEven(' 1 '), true);
    assert.equal(isNotEven('1.0e0'), true);
    assert.equal(isNotEven('9007199254740991'), true);
    assert.equal(isNotEven('-9007199254740991'), true);
  });

  it('throws TypeError for non-numeric and non-finite values without coercion', () => {
    const throwingCoercion = {
      valueOf() {
        throw new Error('valueOf should not be called');
      },
      toString() {
        throw new Error('toString should not be called');
      }
    };

    const invalidInputs = [
      undefined,
      null,
      NaN,
      Infinity,
      -Infinity,
      'Infinity',
      '-Infinity',
      'NaN',
      '1e309',
      '',
      '   ',
      '\t\n',
      'foo',
      '1a',
      true,
      false,
      [],
      [0],
      [1],
      [2],
      {},
      Object.create(null),
      new Date(0),
      new Number(1),
      new String('1'),
      Symbol('1'),
      1n,
      () => 1,
      throwingCoercion
    ];

    for (const input of invalidInputs) {
      assert.throws(() => isNotEven(input), {
        name: 'TypeError',
        message: 'expected a number'
      });
    }
  });

  it('throws Error for non-integer values', () => {
    for (const input of [0.5, -0.5, 1.5, -2.5, '1.1e0', '-2.5']) {
      assert.throws(() => isNotEven(input), {
        name: 'Error',
        message: 'expected an integer'
      });
    }
  });

  it('throws Error for values exceeding MAX_SAFE_INTEGER', () => {
    const unsafeInputs = [
      9007199254740992,
      -9007199254740992,
      '9007199254740992',
      '-9007199254740992',
      '9007199254740993',
      1e21,
      '1e21'
    ];

    for (const input of unsafeInputs) {
      assert.throws(() => isNotEven(input), {
        name: 'Error',
        message: 'value exceeds maximum safe integer'
      });
    }
  });
});
