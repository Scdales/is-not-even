'use strict';

function toFiniteNumber(value) {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : NaN;
  }
  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : NaN;
  }
  return NaN;
}

module.exports = function isNotEven(value) {
  const num = toFiniteNumber(value);
  if (Number.isNaN(num)) {
    throw new TypeError('expected a number');
  }
  if (!Number.isInteger(num)) {
    throw new Error('expected an integer');
  }
  if (!Number.isSafeInteger(num)) {
    throw new Error('value exceeds maximum safe integer');
  }
  return (Math.abs(num) % 2) === 1;
};
