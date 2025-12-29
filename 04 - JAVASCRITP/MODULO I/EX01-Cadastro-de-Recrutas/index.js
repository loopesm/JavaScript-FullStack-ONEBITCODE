function clickMyButton() {

    const myButton = document.querySelector('.my-button')
        myButton.addEventListener('click',myAlert)    

    function myAlert() {
        const firstName = prompt('Digite seu Nome')
        const lastName = prompt('Digite seu Sobrenome')
        const course= prompt('Digite seu Campo de Estudos')
        const birth= prompt('Digite o ano de seu nascimento')

        alert(`Olá ${firstName} ${lastName}, voce tem ${2024-birth} anos e ficamos contentes de saber que você tem interesse em ${course}`)
    }
}

clickMyButton()