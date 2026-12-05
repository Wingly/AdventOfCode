utils = require('./utils')

const buttons = utils.readLinesAsString('input').split(' ').map(button => button.split(/[\[\]]/)[1])

const pressButton = (button, currentValue) => {
    let newVal = currentValue
    if (button.includes('*')) {
        const buttonValue = Number(button.split('')[1])
        newVal = String(Number(newVal) * buttonValue)
    } else if (button.includes('/')) {
        const buttonValue = Number(button.split('')[1])
        newVal = String(Math.floor(Number(newVal) / buttonValue))
    } else if (button.includes('->')) {
        const from = button.split('->')[0]
        const to = button.split('->')[1]
        newVal = newVal.replaceAll(from, to)
    } else if (button.includes('oct')) {
        newVal = Number(newVal).toString(8)
    } else if (button.includes('bksp')) {
        if (newVal.length === 1) {
            newVal = '0'
        } else {
            newVal = newVal.substring(0, newVal.length - 1)
        }
    } else {
        if (button.length > 1) console.log("ogla", button)
        if (currentValue === '0') {
            newVal = button
        } else {
            newVal += button
        }
    }
    return newVal
}

let cache = {}

const buttonPushingTester = (allButtons, currentVal, buttonsLeft, currPath, localCache) => {
    if (buttonsLeft === 0) return [currentVal]

    let layerValue = []
    for (const button of allButtons) {
        if (cache[button].includes(currentVal)) continue
        const newVal = pressButton(button, currentVal)
        if (newVal === currentVal || localCache?.includes(newVal) || newVal.length > 4) continue

        layerValue.push(newVal)

        layerValue.push(...buttonPushingTester(allButtons, newVal, buttonsLeft - 1, [...currPath, button], localCache ? [...localCache, currentVal] : [currentVal]))

        cache[button].push(currentVal)
    }

    return layerValue
}

for (const button of buttons) {
    cache[button] = []
}
let part1 = []
part1.push(...buttonPushingTester(buttons, '0', 3, []),)
console.log([...new Set(part1)].reduce((all, val) => all + Number(val), 0))
let part2 = []
cache = {}
for (const button of buttons) {
    cache[button] = []
}
part2.push(...buttonPushingTester(buttons, '0', -1, []),)
console.log([...new Set(part2)].reduce((all, val) => all + Number(val), 0))
