class heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome
    this.idade = idade
    this.tipo = tipo
  }

  atacar() {
    let ataque = null
    let invalido = true
    let mensagem

    switch(this.tipo) {
      case "mago":
        ataque = "magia"
        break
        
        case "guerreiro":
          ataque = "espada"
          break

        case "monge":
          ataque = "artes marciais"
          break

        case "ninja":
          ataque = "shuriken"
          break

        default:
          invalido = false
    }

    if(invalido === false) {
      mensagem = "Não foi identificaso um tipo de heroi válido!"

    } else {
      mensagem = `o ${this.nome} atacou usando ${ataque}`

    }
    console.log(mensagem)

  }
}

let personagem1 = new heroi("Gino", 43, "mago")
personagem1.atacar()

let personagem2 = new heroi("kakuro", 22, "ninja")
personagem2.atacar()
