utils = require('./utils')

const allBarcodes = utils.readLinesAsStringArray('input')

const barcodeParser = barcodes => {
    const instructions = []
    for (const barcode of barcodes) {
        let subSize = 1
        while (subSize <= barcode.length) {
            const testPart = barcode.slice(0, subSize)
            let success = true
            for (let i = subSize; i < barcode.length; i++) {
                if (testPart[i % subSize] === '?') {
                    testPart[i % subSize] = barcode[i]
                }
                if (barcode[i] !== testPart[i % subSize] && barcode[i] !== '?') {
                    success = false;
                    break
                }
            }
            if (success) {
                instructions.push(testPart)
                break
            }
            subSize++
        }
    }
    return instructions
}
const part1 = barcodeParser(allBarcodes.map(l => l.split('')))
console.log(part1.reduce((count, ins) => count + ins.length, 0))

const part2 = barcodeParser([allBarcodes.join('').split('')])
console.log(part2.reduce((count, ins) => count + ins.length, 0))

