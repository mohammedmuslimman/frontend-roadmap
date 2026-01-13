function sum(numberOne, numberTwo) {
  return `${numberOne} + ${numberTwo} = ${numberOne + numberTwo}`;
}

const obj1 = {
  id: 1,
  name: "Mohammed",
};
const obj2 = {
  id: 1,
  name: "Mohammed",
};

describe("sum is true and objects is equally ", () => {
  it("1 + 2 = 3", () => {
    expect(sum(1, 2)).toBe("1 + 2 = 3");
  });
  it("objects should be equal", () => {
    expect(obj1).toEqual(obj2);
  });
});
