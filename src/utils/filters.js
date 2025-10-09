export const parseRange = (range) => {
  if (!range) return [0, Infinity];

  const numbers = range.match(/\d{3,4}/g);
  if (!numbers || numbers.length === 0) {
    return [0, Infinity];
  }

  if (numbers.length === 1) {
    const num = parseInt(numbers[0], 10);
    return [num, Infinity];
  }

  const min = parseInt(numbers[0], 10);
  const max = parseInt(numbers[1], 10);
  return [min, max];
};

export const parseTuition = (tuitionString) => {
  if (!tuitionString) return null;

  if (/free/i.test(tuitionString)) {
    const nums = tuitionString.match(/\d{1,3}(?:,\d{3})*/g);
    if (!nums) return [0, 0];
    const values = nums.map((n) => parseInt(n.replace(/,/g, ""), 10));
    const upperBound = values.length ? Math.max(...values) : 0;
    return [0, upperBound];
  }

  const nums = tuitionString.match(/\d{1,3}(?:,\d{3})*/g);
  if (!nums) return null;
  const values = nums.map((n) => parseInt(n.replace(/,/g, ""), 10));
  return [Math.min(...values), Math.max(...values)];
};

export const parseTuitionRangeFilter = (range) => {
  if (range.includes("+")) {
    const min = parseInt(range.replace(/\D/g, ""), 10);
    return [min, Infinity];
  }
  const [min, max] = range.split(/–|-/).map((n) => parseInt(n, 10));
  return [min, max];
};

export const rangesOverlap = (range1, range2) =>
  range1[1] >= range2[0] && range1[0] <= range2[1];
