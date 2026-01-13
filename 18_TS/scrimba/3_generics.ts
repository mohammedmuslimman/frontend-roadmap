function identity<T>(parameter: T): T {
  return parameter;
}

let result1 = identity(5); // نوع `T` هو `number`
let result2 = identity("welcome"); // نوع `T` هو `string`
