alert(`BEM VINDO a melhor calculadora do curso de WEB!`)

// REFERENCIA PARA O CAMPO DE TELA 


const tela = document.getElementById("tela")

function adicionarValor(valor) {
    tela.value += valor
}

// LIMPAR TELA 

function limparTela() {
    tela.value = ""
}

// FUNÇÃO APAGA O ULTIMO NÚMERO DA TELA

function apagarUltimo() {
    tela.value = tela.value.slice(0, -1)
}

// CALCULAR RESULTADO 

function calcularResultado() {
    try {
        tela.value = eval(tela.value)
    }
    catch (erro) {
        tela.value = "erro ❌❌❌"
    }
}

// EVENTOS 

// PERMITE EXECULTAR UM CÓDIGO QUANDO UM EVENTO ACONTECE

// TECLADO -

document.addEventListener("keydown", function (evento) {

    //evento.kay guarda a tecla que foi presionado

    const tecla = evento.key

    if ("0123456789/*+-.".includes(tecla)) {
        adicionarValor(tecla)
    }
    if (tecla === "Enter" || /*isso || significa ooooooooooouuuuuuuu em lingua de robo digo JS*/  tecla === "=") {
        calcularResultado()
    }
    if (tecla === "Backspace") {
        limparUltimo()
    }

    if (tecla === "Escape") {
        limparTela()
    }
})