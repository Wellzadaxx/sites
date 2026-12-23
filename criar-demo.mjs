// Cria a demo de uma empresa a partir de um modelo.
// Uso: node criar-demo.mjs <modelo> <pasta> "<Nome da empresa>" [whatsapp]
// Ex.:  node criar-demo.mjs doceria doce-sabor "Doce Sabor" 11999998888
import { cpSync, existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'

const [modelo, pasta, nome, whatsapp] = process.argv.slice(2)
const modelos = readdirSync('modelos')
if (!modelo || !pasta || !nome) {
  console.log('Uso: node criar-demo.mjs <modelo> <pasta> "<Nome da empresa>" [whatsapp]')
  console.log('Modelos: ' + modelos.join(', '))
  process.exit(1)
}
if (!modelos.includes(modelo)) {
  console.error(`Não existe o modelo "${modelo}". Modelos: ${modelos.join(', ')}`)
  process.exit(1)
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(pasta)) {
  console.error('A pasta deve ter só letras minúsculas, números e hífen. Ex.: doce-sabor')
  process.exit(1)
}
const destino = `demos/${pasta}`
if (existsSync(destino)) {
  console.error(`A pasta ${destino} já existe. Escolha outro nome ou edite a que já está lá.`)
  process.exit(1)
}

cpSync(`modelos/${modelo}`, destino, { recursive: true })
const texto = (v) => JSON.stringify(v)
let dados = readFileSync(`${destino}/dados.js`, 'utf8')
dados = dados.replace(/nome: '[^']*'/, `nome: ${texto(nome)}`)
dados = dados.replace(/mensagemWhatsapp: '[^']*'/, `mensagemWhatsapp: ${texto(`Olá, ${nome}! Vi o site e gostaria de mais informações.`)}`)
if (whatsapp) dados = dados.replace(/whatsapp: '[^']*'/, `whatsapp: ${texto(String(whatsapp).replace(/\D/g, ''))}`)
writeFileSync(`${destino}/dados.js`, dados)

// lista de demos da página inicial
const catalogo = JSON.parse(readFileSync('catalogo.json', 'utf8'))
catalogo.demos.push({ pasta, nome, modelo, criada: new Date().toISOString().slice(0, 10) })
writeFileSync('catalogo.json', JSON.stringify(catalogo, null, 2) + '\n')

console.log(`Pronto: ${destino}`)
console.log(`1. Edite ${destino}/dados.js (textos, preços, endereço, horários, Instagram).`)
console.log(`2. Fotos: coloque em ${destino}/fotos/ e preencha "fotos" no dados.js.`)
console.log('3. Envie para o GitHub. O link fica:')
console.log(`   https://wellzadaxx.github.io/sites/demos/${pasta}/`)
