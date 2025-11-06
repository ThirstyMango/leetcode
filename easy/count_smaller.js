var smallerNumbersThanCurrent = function (nums) {
  return nums.map((num) =>
    nums.reduce((accum, val) => {
      if (val < num) return ++accum;
      return accum;
    }, 0)
  );
};

smallerNumbersThanCurrent([8, 1, 2, 2, 3]);
