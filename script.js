
// Formata valores monetários no padrão brasileiro.
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Converte o texto informado pelo usuário em número.
// Também aceita valores com vírgula como separador decimal.
function converterNumero(texto) {
    if (texto === null || texto.trim() === "") {
        return NaN;
    }

    const textoNormalizado = texto.trim().replace(",", ".");
    return Number(textoNormalizado);
}

// Solicita um número válido e positivo.
function solicitarValorPositivo(mensagem) {
    let valor;

    do {
        const resposta = prompt(mensagem);

        if (resposta === null) {
            return null;
        }

        valor = converterNumero(resposta);

        if (isNaN(valor) || valor <= 0) {
            alert("Valor inválido. Informe um número maior que zero.");
        }
    } while (isNaN(valor) || valor <= 0);

    return valor;
}

// 1. CALCULADORA DE DESCONTOS
function calcularDesconto(precoOriginal, percentualDesconto) {
    const valorEconomizado = precoOriginal * (percentualDesconto / 100);
    const precoFinal = precoOriginal - valorEconomizado;

    return {
        valorEconomizado: valorEconomizado,
        precoFinal: precoFinal
    };
}

function executarCalculadoraDescontos() {
    const precoOriginal = solicitarValorPositivo("Digite o preço original do produto (R$):");

    if (precoOriginal === null) return;

    let percentualDesconto = converterNumero(
        prompt("Digite o percentual de desconto (de 0 a 100):")
    );

    while (isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
        alert("Percentual inválido. Informe um valor entre 0 e 100.");

        const resposta = prompt("Digite o percentual de desconto (de 0 a 100):");
        if (resposta === null) return;

        percentualDesconto = converterNumero(resposta);
    }

    const resultado = calcularDesconto(precoOriginal, percentualDesconto);

    alert(
        "RESULTADO - CALCULADORA DE DESCONTOS\n\n" +
        "Preço original: " + formatarMoeda(precoOriginal) + "\n" +
        "Desconto aplicado: " + percentualDesconto + "%\n" +
        "Valor economizado: " + formatarMoeda(resultado.valorEconomizado) + "\n" +
        "Preço final: " + formatarMoeda(resultado.precoFinal)
    );
}

// 2. CALCULADORA DE PARCELAS
function calcularParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

function executarCalculadoraParcelas() {
    const valorTotal = solicitarValorPositivo("Digite o valor total da compra (R$):");

    if (valorTotal === null) return;

    let quantidadeParcelas = Number(prompt("Digite a quantidade de parcelas:"));

    while (!Number.isInteger(quantidadeParcelas) || quantidadeParcelas <= 0) {
        alert("Quantidade inválida. Informe um número inteiro maior que zero.");

        const resposta = prompt("Digite a quantidade de parcelas:");
        if (resposta === null) return;

        quantidadeParcelas = Number(resposta);
    }

    const valorParcela = calcularParcela(valorTotal, quantidadeParcelas);

    alert(
        "RESULTADO - CALCULADORA DE PARCELAS\n\n" +
        "Valor total: " + formatarMoeda(valorTotal) + "\n" +
        "Quantidade de parcelas: " + quantidadeParcelas + "\n" +
        "Valor de cada parcela: " + formatarMoeda(valorParcela) + "\n\n" +
        "Parcelamento sem juros."
    );
}

// 3. SIMULADOR DE INVESTIMENTOS
function simularInvestimento(valorInicial, aporteMensal, taxaMensal, periodoMeses) {
    let saldo = valorInicial;
    let totalInvestido = valorInicial;

    // O rendimento é aplicado primeiro; o aporte entra ao final de cada mês.
    for (let mes = 1; mes <= periodoMeses; mes++) {
        saldo = saldo + (saldo * taxaMensal / 100);
        saldo = saldo + aporteMensal;
        totalInvestido = totalInvestido + aporteMensal;
    }

    const rendimento = saldo - totalInvestido;

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimento: rendimento
    };
}

function executarSimuladorInvestimentos() {
    const valorInicial = solicitarValorPositivo("Digite o valor inicial do investimento (R$):");
    if (valorInicial === null) return;

    const aporteMensalTexto = prompt("Digite o valor do aporte mensal (R$):");
    if (aporteMensalTexto === null) return;

    const aporteMensal = converterNumero(aporteMensalTexto);

    if (isNaN(aporteMensal) || aporteMensal < 0) {
        alert("Aporte inválido. Informe zero ou um valor positivo.");
        return;
    }

    const taxaMensalTexto = prompt("Digite a taxa de rendimento mensal (%):");
    if (taxaMensalTexto === null) return;

    const taxaMensal = converterNumero(taxaMensalTexto);

    if (isNaN(taxaMensal) || taxaMensal < 0) {
        alert("Taxa inválida. Informe zero ou um valor positivo.");
        return;
    }

    let periodoMeses = Number(prompt("Digite o período do investimento em meses:"));

    while (!Number.isInteger(periodoMeses) || periodoMeses <= 0) {
        alert("Período inválido. Informe uma quantidade inteira de meses maior que zero.");

        const resposta = prompt("Digite o período do investimento em meses:");
        if (resposta === null) return;

        periodoMeses = Number(resposta);
    }

    const resultado = simularInvestimento(
        valorInicial,
        aporteMensal,
        taxaMensal,
        periodoMeses
    );

    alert(
        "RESULTADO - SIMULADOR DE INVESTIMENTOS\n\n" +
        "Saldo final: " + formatarMoeda(resultado.saldoFinal) + "\n" +
        "Total investido: " + formatarMoeda(resultado.totalInvestido) + "\n" +
        "Rendimento obtido: " + formatarMoeda(resultado.rendimento) + "\n\n" +
        "Período: " + periodoMeses + " meses"
    );
}

// 4. DIVISOR DE DESPESAS - ETAPA 2: ARRAYS E OBJETOS

// Percorre o array e soma o valor de cada objeto de despesa.
function calcularTotalDespesas(despesas) {
    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total = total + despesas[i].valor;
    }

    return total;
}

// Monta uma relação textual com a descrição e o valor de cada despesa.
function detalharDespesas(despesas) {
    let detalhes = "";

    for (let i = 0; i < despesas.length; i++) {
        detalhes += (i + 1) + ". " +
            despesas[i].descricao + ": " +
            formatarMoeda(despesas[i].valor) + "\n";
    }

    return detalhes;
}

function executarDivisorDespesas() {
    // Array que armazenará os objetos de despesas.
    const despesas = [];
    let continuar;

    alert("DIVISOR DE DESPESAS\n\nCadastre as despesas uma por vez. Ao terminar, escolha 'Cancelar' ou responda 'Não'.");

    do {
        const descricao = prompt("Digite a descrição da despesa:");

        if (descricao === null) {
            break;
        }

        if (descricao.trim() === "") {
            alert("A descrição não pode ficar vazia.");
            continuar = confirm("Deseja cadastrar outra despesa?");
            continue;
        }

        const respostaValor = prompt("Digite o valor da despesa (R$):");

        if (respostaValor === null) {
            break;
        }

        const valor = converterNumero(respostaValor);

        if (isNaN(valor) || valor <= 0) {
            alert("Valor inválido. A despesa precisa ter um valor maior que zero.");
            continuar = confirm("Deseja tentar cadastrar outra despesa?");
            continue;
        }

        // Cada despesa é representada por um objeto.
        const despesa = {
            descricao: descricao.trim(),
            valor: valor
        };

        // Adiciona o objeto ao array.
        despesas.push(despesa);

        alert("Despesa cadastrada com sucesso!");
        continuar = confirm("Deseja informar outra despesa?");

    } while (continuar);

    if (despesas.length === 0) {
        alert("Nenhuma despesa foi cadastrada.");
        return;
    }

    const respostaQuantidadePessoas = prompt("Quantas pessoas participarão da divisão?");
    if (respostaQuantidadePessoas === null) return;

    let quantidadePessoas = Number(respostaQuantidadePessoas);

    while (!Number.isInteger(quantidadePessoas) || quantidadePessoas <= 0) {
        alert("Quantidade inválida. Informe um número inteiro maior que zero.");

        const resposta = prompt("Quantas pessoas participarão da divisão?");
        if (resposta === null) return;

        quantidadePessoas = Number(resposta);
    }

    const totalDespesas = calcularTotalDespesas(despesas);
    const valorPorPessoa = totalDespesas / quantidadePessoas;
    const detalhes = detalharDespesas(despesas);

    alert(
        "RESULTADO - DIVISOR DE DESPESAS\n\n" +
        "DESPESAS CADASTRADAS:\n" +
        detalhes + "\n" +
        "Total das despesas: " + formatarMoeda(totalDespesas) + "\n" +
        "Quantidade de pessoas: " + quantidadePessoas + "\n" +
        "Valor por pessoa: " + formatarMoeda(valorPorPessoa)
    );
}

// Seleciona a ferramenta solicitada pelo botão.
function selecionarFerramenta(opcao) {
    if (opcao !== "1" && opcao !== "2" && opcao !== "3" && opcao !== "4") {
        alert("Ferramenta inválida. Escolha uma opção de 1 a 4.");
    } else {
        switch (opcao) {
            case "1":
                executarCalculadoraDescontos();
                break;
            case "2":
                executarCalculadoraParcelas();
                break;
            case "3":
                executarSimuladorInvestimentos();
                break;
            case "4":
                executarDivisorDespesas();
                break;
        }
    }
}

const botoesFerramentas = document.querySelectorAll(".tool-button");

botoesFerramentas.forEach(function (botao) {
    botao.addEventListener("click", function () {
        selecionarFerramenta(botao.dataset.ferramenta);
    });
});
