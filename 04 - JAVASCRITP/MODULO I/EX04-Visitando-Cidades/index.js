function clickMyButton() {
  const myButton = document.querySelector(".my-button");
  myButton.addEventListener("click", myAlert);

  function myAlert() {
    const nameTourist = prompt("OLá, gostariamos de saber seu nome:");
    let cities = "";
    let countCity = 0;

    let continueCount = prompt("Você já visitou alguma cidade? (Sim/Não)");

    while (continueCount == "Sim") {
      let city = prompt("Qual o nome da cidade que você visitou ?");

      cities += " - " + city + "\n";
      countCity++;
      continueCount = prompt("Você já visitou mais alguma cidade? (Sim/Não)");
    }

alert(`
Nome do Turista: ${nameTourist}
Quantidade de Cidades Visitadas: ${countCity}
Cidades Visitadas: 
${cities}
`);

  }
}

clickMyButton();
