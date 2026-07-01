
document.getElementById("DogForm").addEventListener("submit", function (event) {

    // Impede que a página recarregue ao enviar o formulário
    event.preventDefault();

    // Pega o texto digitado pelo usuário
    let dog = document.getElementById("dog").value.toLowerCase().trim();
    // mudou de const para let e adicionou toLowerCase().trim();

    // Corrige alguns nomes que o usuário pode digitar
    if (dog === "shitzu" || dog === "shih tzu") {
        dog = "shih-tzu";
    }
    //excluiu o if (!/^\d{8}$/.test(dog)) {alert('Por favor, digite um CEP válido com 8 números.');return;}

    // Verifica se o campo foi preenchido
    if (dog === "") {
        alert("Por favor, digite o nome de uma raça.");
        return;
    }
//adicional antes do fetch

    // Faz a requisição para a API
    fetch(`https://dog.ceo/api/breed/${dog}/images`)
        .then(response => response.json())
        .then(data => {

            // Se a raça não existir
            if (data.status === "error") {
                document.getElementById("resultado").innerHTML =
                    "<p>Raça não encontrada.</p>";
                return;
            }

            // Guarda as 3 primeiras imagens
            let resultadoHTML = `
                <h2>Raça: ${dog}</h2>
            `;

            for (let i = 0; i < 3; i++) {
                resultadoHTML += `
                    <img src="${data.message[i]}"
                         alt="${dog}"
                         width="250"
                         style="margin:10px; border-radius:10px;">
                `;
            }

            // Mostra as imagens na tela
            document.getElementById("resultado").innerHTML = resultadoHTML;
        })

        .catch(error => {
            console.error("Erro ao buscar as imagens:", error);
            document.getElementById("resultado").innerHTML =
                "<p>Erro ao buscar as imagens.</p>";
        });

});