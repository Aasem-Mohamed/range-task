const { numberSequence, generateSequence } = require('./index');

console.log("--- Iterator ---");
const it = numberSequence(1, 5, 1);
console.log(it.next());
console.log([...numberSequence(1, 5, 1)]);

console.log("\n--- Generator ---");
for (const val of generateSequence(0, 10, 2)) {
  console.log(val);
}
