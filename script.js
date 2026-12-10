// Utilidades gerais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function converterNumero(valor) {
    if (typeof valor !== "string" || valor.trim() === "") {
        return NaN;
    }

    return Number(valor.trim().replace(",", "."));
}

function montarResultado(containerId, itens) {
    const container = document.getElementById(containerId);
    container.innerHTML = '<div class="result-grid"></div>';
    const grid = container.querySelector(".result-grid");

    itens.forEach(function (item, indice) {
        const linha = document.createElement("div");
        linha.className = "result-item" + (indice === 0 ? " highlight" : "");

        const rotulo = document.createElement("span");
        rotulo.textContent = item.rotulo;

        const valor = document.createElement("strong");
        valor.textContent = item.valor;

        linha.append(rotulo, valor);
        grid.appendChild(linha);
    });
}

function abrirPainel(nomePainel) {
    const abas = document.querySelectorAll(".tool-tab");
    const paineis = document.querySelectorAll(".tool-panel");

    abas.forEach(function (aba) {
        const ativa = aba.dataset.tab === nomePainel;
        aba.classList.toggle("active", ativa);
        aba.setAttribute("aria-selected", ativa ? "true" : "false");
    });

    paineis.forEach(function (painel) {
        const ativa = painel.id === "panel-" + nomePainel;
        painel.classList.toggle("active", ativa);
        painel.hidden = !ativa;
    });

    document.getElementById("calculadoras").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// 1. Calculadora de descontos
function calcularDesconto(precoOriginal, percentualDesconto) {
    const valorEconomizado = precoOriginal * percentualDesconto / 100;
    const precoFinal = precoOriginal - valorEconomizado;

    return {
        valorEconomizado: valorEconomizado,
        precoFinal: precoFinal
    };
}

const formDesconto = document.getElementById("form-desconto");

formDesconto.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const precoOriginal = converterNumero(document.getElementById("preco-original").value);
    const percentualDesconto = converterNumero(document.getElementById("percentual-desconto").value);
    const erro = document.getElementById("erro-desconto");

    if (Number.isNaN(precoOriginal) || precoOriginal < 0) {
        erro.textContent = "Informe um preço original válido maior ou igual a zero.";
        return;
    }

    if (Number.isNaN(percentualDesconto) || percentualDesconto < 0 || percentualDesconto > 100) {
        erro.textContent = "Informe um desconto entre 0% e 100%.";
        return;
    }

    erro.textContent = "";
    const resultado = calcularDesconto(precoOriginal, percentualDesconto);

    montarResultado("resultado-desconto", [
        { rotulo: "Preço final", valor: formatarMoeda(resultado.precoFinal) },
        { rotulo: "Preço original", valor: formatarMoeda(precoOriginal) },
        { rotulo: "Desconto aplicado", valor: percentualDesconto.toLocaleString("pt-BR") + "%" },
        { rotulo: "Valor economizado", valor: formatarMoeda(resultado.valorEconomizado) }
    ]);
});

// 2. Calculadora de parcelas
function calcularParcela(valorTotal, quantidadeParcelas) {
    return valorTotal / quantidadeParcelas;
}

const formParcelas = document.getElementById("form-parcelas");

formParcelas.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const valorTotal = converterNumero(document.getElementById("valor-parcelas").value);
    const quantidadeParcelas = converterNumero(document.getElementById("quantidade-parcelas").value);
    const erro = document.getElementById("erro-parcelas");

    if (Number.isNaN(valorTotal) || valorTotal <= 0) {
        erro.textContent = "Informe um valor total maior que zero.";
        return;
    }

    if (!Number.isInteger(quantidadeParcelas) || quantidadeParcelas <= 0) {
        erro.textContent = "Informe uma quantidade inteira de parcelas maior que zero.";
        return;
    }

    erro.textContent = "";
    const valorParcela = calcularParcela(valorTotal, quantidadeParcelas);

    montarResultado("resultado-parcelas", [
        { rotulo: "Valor por parcela", valor: formatarMoeda(valorParcela) },
        { rotulo: "Valor total", valor: formatarMoeda(valorTotal) },
        { rotulo: "Quantidade", valor: quantidadeParcelas + " parcelas" },
        { rotulo: "Modalidade", valor: "Sem juros" }
    ]);
});

// 3. Simulador de investimentos
function simularInvestimento(valorInicial, aporteMensal, taxaMensal, periodoMeses) {
    let saldo = valorInicial;
    let totalInvestido = valorInicial;

    for (let mes = 1; mes <= periodoMeses; mes++) {
        saldo = saldo + saldo * taxaMensal / 100;
        saldo = saldo + aporteMensal;
        totalInvestido = totalInvestido + aporteMensal;
    }

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimento: saldo - totalInvestido
    };
}

const formInvestimento = document.getElementById("form-investimento");

formInvestimento.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const valorInicial = converterNumero(document.getElementById("investimento-inicial").value);
    const aporteMensal = converterNumero(document.getElementById("aporte-mensal").value);
    const taxaMensal = converterNumero(document.getElementById("taxa-mensal").value);
    const periodoMeses = converterNumero(document.getElementById("periodo-meses").value);
    const erro = document.getElementById("erro-investimento");

    if (Number.isNaN(valorInicial) || valorInicial < 0) {
        erro.textContent = "Informe um investimento inicial válido.";
        return;
    }
    if (Number.isNaN(aporteMensal) || aporteMensal < 0) {
        erro.textContent = "Informe um aporte mensal válido maior ou igual a zero.";
        return;
    }
    if (Number.isNaN(taxaMensal) || taxaMensal < 0) {
        erro.textContent = "Informe uma taxa mensal válida maior ou igual a zero.";
        return;
    }
    if (!Number.isInteger(periodoMeses) || periodoMeses <= 0) {
        erro.textContent = "Informe um período inteiro maior que zero.";
        return;
    }

    erro.textContent = "";
    const resultado = simularInvestimento(valorInicial, aporteMensal, taxaMensal, periodoMeses);

    montarResultado("resultado-investimento", [
        { rotulo: "Saldo final", valor: formatarMoeda(resultado.saldoFinal) },
        { rotulo: "Total investido", valor: formatarMoeda(resultado.totalInvestido) },
        { rotulo: "Rendimento obtido", valor: formatarMoeda(resultado.rendimento) },
        { rotulo: "Período", valor: periodoMeses + " meses" }
    ]);
});

// 4. Divisor de despesas
const despesas = [];

function calcularTotalDespesas() {
    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total = total + despesas[i].valor;
    }

    return total;
}

function atualizarListaDespesas() {
    const lista = document.getElementById("lista-despesas");
    const contador = document.getElementById("qtd-despesas");
    lista.innerHTML = "";

    contador.textContent = despesas.length + (despesas.length === 1 ? " item" : " itens");

    if (despesas.length === 0) {
        const vazio = document.createElement("li");
        vazio.className = "empty-expense";
        vazio.textContent = "Nenhuma despesa adicionada.";
        lista.appendChild(vazio);
    } else {
        despesas.forEach(function (despesa) {
            const item = document.createElement("li");

            const nome = document.createElement("span");
            nome.textContent = despesa.descricao;

            const valor = document.createElement("strong");
            valor.textContent = formatarMoeda(despesa.valor);

            const remover = document.createElement("button");
            remover.type = "button";
            remover.className = "remove-expense";
            remover.textContent = "×";
            remover.setAttribute("aria-label", "Remover " + despesa.descricao);
            remover.dataset.id = despesa.id;

            remover.addEventListener("click", function () {
                const indice = despesas.findIndex(function (itemDespesa) {
                    return itemDespesa.id === Number(remover.dataset.id);
                });

                if (indice !== -1) {
                    despesas.splice(indice, 1);
                    atualizarListaDespesas();
                    atualizarResultadoDespesas();
                }
            });

            item.append(nome, valor, remover);
            lista.appendChild(item);
        });
    }

    atualizarResultadoDespesas();
}

function atualizarResultadoDespesas() {
    const total = calcularTotalDespesas();
    const participantes = converterNumero(document.getElementById("quantidade-participantes").value);
    const container = document.getElementById("resultado-despesas");

    if (despesas.length === 0) {
        container.innerHTML = '<div class="result-placeholder"><span>⇄</span><p>Adicione despesas para atualizar a divisão.</p></div>';
        return;
    }

    if (!Number.isInteger(participantes) || participantes <= 0) {
        container.innerHTML = '<p class="form-error">Informe uma quantidade inteira de participantes maior que zero.</p>';
        return;
    }

    const porPessoa = total / participantes;
    container.innerHTML = '<div class="result-grid"></div>';
    const grid = container.querySelector(".result-grid");
    const itens = [
        { rotulo: "Valor por pessoa", valor: formatarMoeda(porPessoa) },
        { rotulo: "Total das despesas", valor: formatarMoeda(total) },
        { rotulo: "Quantidade de despesas", valor: String(despesas.length) },
        { rotulo: "Participantes", valor: String(participantes) }
    ];

    itens.forEach(function (item, indice) {
        const linha = document.createElement("div");
        linha.className = "result-item" + (indice === 0 ? " highlight" : "");
        const rotulo = document.createElement("span");
        rotulo.textContent = item.rotulo;
        const valor = document.createElement("strong");
        valor.textContent = item.valor;
        linha.append(rotulo, valor);
        grid.appendChild(linha);
    });
}

const formDespesa = document.getElementById("form-despesa");

formDespesa.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const descricao = document.getElementById("descricao-despesa").value.trim();
    const valor = converterNumero(document.getElementById("valor-despesa").value);
    const erro = document.getElementById("erro-despesa");

    if (descricao === "") {
        erro.textContent = "Informe a descrição da despesa.";
        return;
    }
    if (Number.isNaN(valor) || valor <= 0) {
        erro.textContent = "Informe um valor maior que zero.";
        return;
    }

    erro.textContent = "";
    despesas.push({
        id: Date.now(),
        descricao: descricao,
        valor: valor
    });

    formDespesa.reset();
    atualizarListaDespesas();
});

document.getElementById("quantidade-participantes").addEventListener("input", atualizarResultadoDespesas);

// Eventos de navegação por abas e cartões
document.querySelectorAll(".tool-tab").forEach(function (aba) {
    aba.addEventListener("click", function () {
        switch (aba.dataset.tab) {
            case "desconto":
                abrirPainel("desconto");
                break;
            case "parcelas":
                abrirPainel("parcelas");
                break;
            case "investimento":
                abrirPainel("investimento");
                break;
            case "despesas":
                abrirPainel("despesas");
                break;
        }
    });
});

document.querySelectorAll(".tool-button").forEach(function (botao) {
    botao.addEventListener("click", function () {
        const ferramentas = {
            "1": "desconto",
            "2": "parcelas",
            "3": "investimento",
            "4": "despesas"
        };
        abrirPainel(ferramentas[botao.dataset.ferramenta]);
    });
});

// Navegação interna da barra superior
document.querySelectorAll(".topbar-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        document.querySelectorAll(".topbar-nav a").forEach(function (item) {
            item.classList.remove("active");
        });
        link.classList.add("active");
    });
});
