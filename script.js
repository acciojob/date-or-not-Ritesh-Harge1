function isDate(input) {
  // Case 1: input is a Date object
  if (input instanceof Date) {
    return !isNaN(input.getTime());
  }

  // Case 2: input is string or number -> try to parse it
  if (typeof input === "string" || typeof input === "number") {
    const parsed = new Date(input);
    return !isNaN(parsed.getTime());
  }

  // Otherwise not a date
  return false;
}

// Example tests
console.log(isDate(new Date()));      // true
console.log(isDate("2023-08-11"));    // true
console.log(isDate("not a date"));    // false
console.log(isDate(1691769600000));   // true (timestamp)
console.log(isDate({}));              // false

