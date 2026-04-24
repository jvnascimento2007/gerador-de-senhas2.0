// arquivos de estilo
import './style.css';
import './mobile-l-425px.css'
import './tablet-768px.css'

// função util de gerar inteiro aleatório
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}

// gerar senha
function generatePassword(config) {
    // conjuntos de caracteres
    const lowerCaseSet = 'abcdefghijklmnopqrstuvwxyz'
    const upperCaseSet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const numbersSet = '0123456789'
    const symbolsSet = '=+-*/%&(){}[]$#@!?^<>;:'
    // conjunto de caracteres selecionado
    var selectedCharset = ''

    if(config['lowercaseset'] == true) {
        selectedCharset += lowerCaseSet
    }
    if(config['uppercaseset'] == true) {
        selectedCharset += upperCaseSet
    }
    if(config['numberset'] == true) {
        selectedCharset += numbersSet
    }
    if(config['symbolsset'] == true) {
        selectedCharset += symbolsSet
    }
    // seleciona aleatoriamente dentro do conjunto e gera uma senha disso
    var generatedPassword = ''
    for(var i = 0; i < config['lenght']; i++) {
        const position = getRandomInt(selectedCharset.length)
        generatedPassword += selectedCharset[position]
    }

    return generatedPassword
}

// botão de submit do formulario
const submitGenerationButton = document.getElementById('submit-generation')
// event listener de clique
submitGenerationButton.addEventListener('click', () => {
    // seleção do conjunto de caracteres
    const charsetLowercaseChecked = document.getElementById('charset-lowercase').checked
    const charsetUppercaseChecked = document.getElementById('charset-uppercase').checked
    const charsetNumbersChecked = document.getElementById('charset-numbers').checked
    const charsetSymbolsChecked = document.getElementById('charset-symbols').checked
    // tamanho de geração da senha
    const generationLenght = document.getElementById('gen-lenght').value
    // gera a senha
    const generatedPassword = generatePassword(
        {
            'lowercaseset': charsetLowercaseChecked,
            'uppercaseset': charsetUppercaseChecked,
            'numberset': charsetNumbersChecked,
            'symbolsset': charsetSymbolsChecked,
            'lenght': generationLenght
        }
    )
    // exibe na saída a senha
    const generationOutput = document.getElementById('generation-output')
    generationOutput.value = generatedPassword
})
// botão de copiar do output
const copyOutputButton = document.getElementById('copy-output')
// event listener de clique
copyOutputButton.addEventListener('click', () => {
    const generationOutput = document.getElementById('generation-output').value
    navigator.clipboard.writeText(generationOutput)
})