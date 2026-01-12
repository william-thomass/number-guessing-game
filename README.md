# 🎮 Number Guessing Game CLI

Um jogo interativo de adivinhação via linha de comando desenvolvido em **Node.js** e **TypeScript**. 

---

## 🚀 O Projeto
O computador seleciona aleatoriamente um número entre 1 e 100, e o jogador deve adivinhá-lo dentro de um limite de tentativas baseado no nível de dificuldade escolhido.

## 🛠️ Tecnologias e Conceitos
* **Runtime:** Node.js (utilizando o módulo nativo `node:readline/promises`).
* **Linguagem:** TypeScript com tipagem estrita.


## 📊 Níveis de Dificuldade
O número de chances é definido pela dificuldade selecionada no início da partida:

| Nível | Tentativas |
| :--- | :--- |
| **Easy** | 10 chances |
| **Medium** | 5 chances |
| **Hard** | 3 chances |

## 💻 Comandos

 `npx tsx src/game.ts`