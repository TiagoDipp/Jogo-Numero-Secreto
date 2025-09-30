//let titulo =  document.querySelector('h1');
//titulo.innerHTML = "Jesus Cristo é o caminho!";

//let paragrafo = document.querySelector('p');
//paragrafo.innerHTML = "Escolha um número entre 1 e 10";
let numeroSorteados = [];
let numeroSecreto = gerarNumeroAleatorio();
let numeroTentativas = 1;

function exibirTextoNaTela (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;


}

exibirTextoNaTela('h1' , 'Jesus é o caminho')
exibirTextoNaTela('p' , 'Escolha um número entre 1 e 10')



function verificarChute () {
    let chute = document.querySelector('input').value

    if (chute == numeroSecreto) 
        {exibirTextoNaTela('h1', 'Acertou o numero secreto!');

        let palavraTentativaOuTentativas = numeroTentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o número secreto com ${numeroTentativas} ${palavraTentativaOuTentativas}`

            exibirTextoNaTela('p', mensagemTentativas);
            
            document.getElementById('reiniciar').removeAttribute('disabled')}

    else {
        if (chute > numeroSecreto) 
           {exibirTextoNaTela ('h1', 'O numero secreto é menor que o chute');}
        else {exibirTextoNaTela ('h1', 'O numero secreto é maior que o chute');}


//para caso erre, aumentar o numero de tentativas

        numeroTentativas = numeroTentativas + 1;

        limparCampo()
    }

}

function gerarNumeroAleatorio() 
{let numeroAleatorioGerado = parseInt(Math.random() * 10 + 1);

if (numeroSorteados.includes(numeroAleatorioGerado)) 
    {return gerarNumeroAleatorio();}
else {
     numeroSorteados.push(numeroAleatorioGerado);
    console.log(numeroSorteados);
    return numeroAleatorioGerado

}



}

  function limparCampo () {

    chute = document.querySelector('input');
    chute.value = '';}
  
function reiniciarJogo () {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirTextoNaTela('h1' , 'Jesus é o caminho');
    exibirTextoNaTela('p' , 'Escolha um número entre 1 e 10');
    





}