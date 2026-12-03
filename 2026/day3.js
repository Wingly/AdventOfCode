utils = require('./utils')

const map = utils.readLinesAsStringArray('input').map(l => l.split(''))

const treeLines = map.reduce((allTrees, row, i) => {
    const treesInRow = row.reduce((rowTrees, pos, j) => {
        if (pos === '#') {
            rowTrees.push(j)
        }
        return rowTrees
    }, [])
    allTrees.push(treesInRow)
    return allTrees
}, [])

let squares = 0
let rotatedSquares = 0


const treeLookUpTable = treeLines.reduce((table, row, i) => {
    row.forEach(tree => table[`${i}-${tree}`] = true)
    return table
}, {})
const allTrees = treeLines.reduce((all, row, i) => {
    all.push(...row.map((tree) => ([i, tree])))
    return all
}, [])

for (let i = 0; i < allTrees.length; i++) {
    const mainTree = allTrees[i]

    for (let j = i + 1; j < allTrees.length; j++) {
        const compareTree = allTrees[j]

        let distY = (compareTree[0] - mainTree[0])
        let distX = (compareTree[1] - mainTree[1])
        if (compareTree[0] === mainTree[0]) {
            const square1 = `${mainTree[0] + distX}-${mainTree[1]}`
            const square2 = `${compareTree[0] + distX}-${compareTree[1]}`
            if (square1 !== square2 && treeLookUpTable[square1] && treeLookUpTable[square2]) {
                squares++
                continue
            }
        } else if (compareTree[1] !== mainTree[1] && mainTree[1] > compareTree[1]) {
            const rotated1 = [mainTree[0] + Math.abs(distX), mainTree[1] + distY]
            const rotated2 = [compareTree[0] + Math.abs(distX), compareTree[1] + distY]

            if (treeLookUpTable[rotated1.join('-')] && treeLookUpTable[rotated2.join('-')]) {

                rotatedSquares++
            }
        }

    }

}
//part1
console.log(squares)
//part2
console.log(rotatedSquares + squares)