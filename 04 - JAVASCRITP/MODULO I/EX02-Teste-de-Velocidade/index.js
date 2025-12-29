function clickMyButton() {

    const myButton = document.querySelector('.my-button')
        myButton.addEventListener('click',myAlert)    

    function myAlert() {
        const nameCar1 = prompt('Digite o Nome do Primeiro Carro')
        const speedCar1 = parseFloat(prompt('Digite a valocidade do Primeiro Carro'))
        const nameCar2 = prompt('Digite o Nome do Segundo Carro')
        const speedCar2 = parseFloat(prompt('Digite a valocidade do Segundo Carro Carro'))

            if(speedCar1>speedCar2){
                alert(`${nameCar1} está mais rápido do que ${nameCar2}`)
            }
            else if(speedCar2>speedCar1){
                alert(`${nameCar2} está mais rápido do que ${nameCar1}`)
            }
            else if(speedCar2==speedCar1){
                alert(`${nameCar1} e ${nameCar2} tem a mesma velocidade`)
            }
            else {
                alert('Digite dados válidos!')
            }
        }
        

}

clickMyButton()