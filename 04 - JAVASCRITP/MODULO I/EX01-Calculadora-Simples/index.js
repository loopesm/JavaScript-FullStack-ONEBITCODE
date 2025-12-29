function clickMyButton() {

    const myButton = document.querySelector('.my-button')
        myButton.addEventListener('click',myAlert)    

    function myAlert() {
        const num1 = parseFloat(prompt('Digite o Primeiro Número'))
        const num2 = parseFloat(prompt('Digite o Segundo Número'))

        const sum = num1 + num2
        const subtract = num1 - num2 
        const multiple = num1 * num2 
        const divide = num1 / num2

        alert(`
            Veja o resultado das Operações Simples: 
            Soma = ${sum}
            Subtração = ${subtract}
            Multiplicação = ${multiple}
            Divisão = ${divide}
            `)
    }
}

clickMyButton()