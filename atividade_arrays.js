let itens = [];
let opcao = "";

while (opcao !== "5") {
    opcao = prompt(
        "CONTROLE DE ITENS\n" +
        "1 - Adicionar item\n" +
        "2 - Mostrar item(s)\n" +
        "3 - Atualizar item\n" +
        "4 - Remover item\n" +
        "5 - Sair\n\n" +
        "Escolha uma opção:"
    );

    if (opcao === "1") {
        let item = prompt("Digite o nome do item:");
        if (item !== null && item.trim() !== "") {
            itens.push(item);
            alert("Item adicionado!");
        } else {
            alert("Digite um nome válido.");
        }

    } else if (opcao === "2") {
        if (itens.length === 0) {
            alert("Não existem itens cadastrados.");
        } else {
            let escolha = prompt(
                "Digite o número do item ou 0 para mostrar todos:\n" +
                itens.map((item, i) => (i + 1) + " - " + item).join("\n")
            );

            if (escolha === "0") {
                alert("Itens cadastrados:\n" + itens.join("\n"));
            } else if (escolha !== null && escolha !== "" &&
                       Number(escolha) >= 1 && Number(escolha) <= itens.length) {
                alert("Item: " + itens[Number(escolha) - 1]);
            } else {
                alert("Número inválido.");
            }
        }

    } else if (opcao === "3") {
        if (itens.length === 0) {
            alert("Não existem itens para atualizar.");
        } else {
            let numero = Number(prompt(
                "Qual item deseja atualizar?\n" +
                itens.map((item, i) => (i + 1) + " - " + item).join("\n")
            ));

            if (numero >= 1 && numero <= itens.length) {
                let novoItem = prompt("Digite o novo nome:");
                if (novoItem !== null && novoItem.trim() !== "") {
                    itens[numero - 1] = novoItem;
                    alert("Item atualizado!");
                } else {
                    alert("Digite um nome válido.");
                }
            } else {
                alert("Número inválido.");
            }
        }

    } else if (opcao === "4") {
        if (itens.length === 0) {
            alert("Não existem itens para remover.");
        } else {
            let tipo = prompt(
                "1 - Remover o primeiro\n" +
                "2 - Remover o último\n" +
                "3 - Remover um item específico"
            );

            if (tipo === "1") {
                itens.shift();
                alert("Primeiro item removido!");
            } else if (tipo === "2") {
                itens.pop();
                alert("Último item removido!");
            } else if (tipo === "3") {
                let numero = Number(prompt(
                    "Qual item deseja remover?\n" +
                    itens.map((item, i) => (i + 1) + " - " + item).join("\n")
                ));

                if (numero >= 1 && numero <= itens.length) {
                    itens.splice(numero - 1, 1);
                    alert("Item removido!");
                } else {
                    alert("Número inválido.");
                }
            } else {
                alert("Opção inválida.");
            }
        }

    } else if (opcao === "5" || opcao === null) {
        alert("Sistema encerrado.");

    } else {
        alert("Opção inválida. Tente novamente.");
    }
}
