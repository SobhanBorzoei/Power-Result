const fisrtNumber = +prompt('Enter The First Number:')
const secondNumber = +prompt('Enter The Second Number:')

if (isNaN(fisrtNumber && secondNumber)) {
    console.log('Please enter the number correctly.');
} else {
    const power = fisrtNumber ** secondNumber
    console.log(power);
}