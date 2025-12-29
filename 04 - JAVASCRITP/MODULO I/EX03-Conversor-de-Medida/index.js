function clickMyButton() {

    const myButton = document.querySelector('.my-button')
        myButton.addEventListener('click',myAlert)    

    function myAlert() {
        
        const valueToConvert = parseFloat(prompt("Digite em valor em metros para convertermos:"))

        const optionConvert = parseFloat(prompt(`
            Escolha uma opção para converter: 

            1 = milímetro (mm)
            2 = centímetro (cm)
            3 = decímetro (dm)
            4 = decâmetro (dam)
            5 = hectômetro (hm)
            6= quilômetro (km)

            `))
        switch (optionConvert) {
            case 1:
                alert(`O valor ${valueToConvert} metros em Milímetros (mm) é igual a: ${valueToConvert*1000} mm`)
                break
            case 2:
                alert(`O valor ${valueToConvert} metros em Centímetros (cm) é igual a: ${valueToConvert*100} cm`)
                break 
            case 3:
                alert(`O valor ${valueToConvert} metros em Decímetros (dm) é igual a: ${valueToConvert*10} dm`)
                break         
            case 4:
                alert(`O valor ${valueToConvert} metros em Decâmetros (dam) é igual a: ${valueToConvert/10} dam`)
                break 
            case 5:
                alert(`O valor ${valueToConvert} metros em Hectômetros (hm) é igual a: ${valueToConvert/100} hm`)
                break 
            case 6:
                alert(`O valor ${valueToConvert} metros em Quilômetros (km) é igual a: ${valueToConvert/1000} km`)
                break 
            default:
                alert('Digite um valor válido')
        }

        }
        

}

clickMyButton()