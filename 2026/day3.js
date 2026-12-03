utils = require('./utils')

const map = utils.readLinesAsStringArray('input').map(l => l.split(''))

let squares = 0
let rotatedSquares = 0

const allTrees = map.reduce((all, row, i) => {
    row.forEach((pos, j) => {
        if (pos === '#') all.push([i, j])
    })
    return all
}, [])

for (let i = 0; i < allTrees.length; i++) {
    const mainTree = allTrees[i]

    for (let j = i + 1; j < allTrees.length; j++) {
        const compareTree = allTrees[j]

        let distY = (compareTree[0] - mainTree[0])
        let distX = (compareTree[1] - mainTree[1])
        if (compareTree[0] === mainTree[0]) {
            const square1 = [mainTree[0] + distX, mainTree[1]]
            const square2 = [compareTree[0] + distX, compareTree[1]]
            if (map[square1[0]]?.[square1[1]] === '#' && map[square2[0]]?.[square2[1]] === '#') {
                squares++
                continue
            }
        } else if (compareTree[1] !== mainTree[1] && mainTree[1] > compareTree[1]) {
            const rotated1 = [mainTree[0] + Math.abs(distX), mainTree[1] + distY]
            const rotated2 = [compareTree[0] + Math.abs(distX), compareTree[1] + distY]

            if (map[rotated1[0]]?.[rotated1[1]] === '#' && map[rotated2[0]]?.[rotated2[1]] === '#') {
                rotatedSquares++
            }
        }
    }
}

//part1
console.log(squares)
//part2
console.log(rotatedSquares + squares)