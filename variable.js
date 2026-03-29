// var → old way (function scoped)
// let → block scoped (value change ho sakti hai)
// const → block scoped (value change nahi hoti)
var a = 10;
let b = 20;
const c = 30;

b = 50; // allowed
c = 100; // error