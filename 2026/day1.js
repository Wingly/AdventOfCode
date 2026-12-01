utils = require('./utils')


const crates = utils.readLinesAsStringArray('input')


const counts = {}

for (const crate of crates) {
    if (counts[crate]) {
        counts[crate]++
    } else {
        counts[crate] = 1
    }
}
const sorted = Object.keys(counts).sort((c1, c2) => counts[c2] - counts[c1])

//part 1
console.log(sorted.slice(0, 3).reduce((prev, tot) => Number(prev) * tot, 1))

//part2
console.log(sorted.slice(sorted.length - 3).reduce((prev, tot) => Number(prev) * tot, 1))