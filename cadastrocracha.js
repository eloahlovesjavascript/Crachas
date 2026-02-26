const botao = document.getElementById('finalizar');
const nomeInput = document.getElementById('nome');
const cargoInput = document.getElementById('cargo');
const area = document.querySelector(".areaprofissional");
const cracha = document.querySelector('.geracaodecracha');

botao.addEventListener("click", function (event) {
    event.preventDefault();  

    const nome = nomeInput.value;
    const cargo = cargoInput.value;
    const areaprofissional = area.options[area.selectedIndex].text;

    if (nome !== "" && cargo !== "") {

        // Atualiza nome e cargo
        document.querySelector(".nomecracha").textContent = nome;
        document.querySelector(".cargocracha").textContent = cargo;

      
        if (areaprofissional === "Design") {
          cracha.style.color = "#6b4e9b"
            cracha.style.backgroundColor = "#9d89a6";
            cracha.style.borderColor = "#a4bfab";
        } 
        else if (areaprofissional === "Desenvolvimento") {
          cracha.style.color = "#1e2447"
            cracha.style.backgroundColor = "#9eb8d7";
            cracha.style.borderColor = "#a4bfab";
        } 
        else {
          cracha.style.color = "#614433"
            cracha.style.backgroundColor = "white";
            cracha.style.borderColor = "#a4bfab";
        }

    } else {
        alert("Preencha todos os campos obrigatórios!");
    }
});