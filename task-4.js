"use strict";
console.log("Задача 4");
class StringBuilder {
  _value;
  constructor(value) {
    this._value = value;
  }
  get value() {
    return this._value;
  }
  append(a) {
    this._value = this._value + a;
  }
  prepend(a) {
    this._value = a + this._value;
  }
  pad(a) {
    this._value = a + this._value + a;
  }
}
const builder = new StringBuilder(".");

builder.append("^");
console.log(builder.value); // '.^'

builder.prepend("^");
console.log(builder.value); // '^.^'

builder.pad("=");
console.log(builder.value); // '=^.^='
