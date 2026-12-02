utils = require('./utils')

const program = utils.readLinesAsString('input')

const waypoints = "roygbv".split('')

const distances = waypoints.reduce((all, curr, i) => {
    all[curr] = { wpToDist: {}, distToWp: {} }
    waypoints.map((wp, j) => {
        const d = i < j ? j - i : j + 6 - i
        all[curr].wpToDist[wp] = d
        all[curr].distToWp[d] = wp
    })
    all[curr].wpToDist[curr] = 6
    all[curr].distToWp[6] = curr
    return all
}, {})

const runProgram = prog => {
    let position = waypoints[0]
    let dist = 0
    for (const p of prog) {
        dist += distances[position].wpToDist[p]
        position = p
    }
    return dist
}

let currPos = waypoints[0]
const programArr = program.split('')
const sortedProgram = []
const bestOptionsForWp = waypoints.reduce((all, wp) => {
    all[wp] = Object.keys(distances[wp].distToWp)
        .sort((a, b) => b - a)
        .map(dist => distances[wp].distToWp[dist])
    return all
}, {})

while (programArr.length) {
    const bestOptions = bestOptionsForWp[currPos]
    for (const option of bestOptions) {
        const i = programArr.findIndex(p => p === option)
        if (i !== -1) {
            programArr.splice(i, 1)
            sortedProgram.push(option)
            currPos = option
            break
        }
    }
}
//part1
console.log(runProgram(program))
//part 2
console.log(runProgram(sortedProgram))
