utils = require('./utils')


const lightConnections = utils.readLinesAsStringArray('input')

const map = {}

for (const connection of lightConnections) {
    const [source, others] = connection.split('-')
    if (map[source]) {
        map[source].push(...others.split(','))
    } else {
        map[source] = others.split(',')
    }
    for (const other of others.split(',')) {
        if (map[other]) {
            map[other].push(source)
        } else {
            map[other] = [source]
        }
    }
}

const gridWidth = Math.sqrt(Object.keys(map).length)
const optimalDistances = ((gridWidth - 1) / 2)

const nodeExpander = (currentNode, ignoreList) => {
    if (!currentNode) return 0;
    let retVal = 1
    for (const node of map[currentNode].filter(n => !ignoreList.includes(n))) {
        const neighbours = map[node].filter(n => n !== currentNode)

        if (neighbours.some(neighbour => ignoreList.includes(neighbour))) {
            continue
        }
        if (!node) return 1
        const newIgnoreList = [...map[currentNode]]
        retVal += nodeExpander(node, newIgnoreList)
    }
    return retVal
}

let best = ''

const part2Dists = { '1': [], '2': [], '3': [], '7': [], '2026': [], '6': [] }
const part2Keys = Object.keys(part2Dists)

for (const node of Object.keys(map)) {

    const needsExpansion = map[node]
    //if (needsExpansion.length !== 4) continue
    const dists = []
    for (let i = 0; i < needsExpansion.length; i++) {
        let dist = nodeExpander(needsExpansion[i], [...needsExpansion, node])
        dists.push(dist)
    }
    if (dists.every(d => d === optimalDistances)) {
        best = node
        //break
    }

    if (part2Keys.includes(node)) {
        part2Dists[node] = dists
    }

}
console.log("part1", best)

