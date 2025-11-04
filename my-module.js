const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  ranges.sort((a, b) => a[0] - b[0]);

  const result = [];
  let current = ranges[0].slice();

  for (let i = 1; i < ranges.length; i++) {
    const [start, end] = ranges[i];

    if (start <= current[1] + threshold) {
      current[1] = Math.max(current[1], end);
    } else {
      result.push(current);
      current = [start, end];
    }
  }

  result.push(current);
  return result;
};

module.exports = { mergeTimeRanges };
