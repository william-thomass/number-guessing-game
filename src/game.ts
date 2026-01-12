import * as readline from 'node:readline/promises'
import { stdout as output, stdin as input } from 'node:process'
import { StartGame } from './use-case/start-game-use-case.js'


const rl = readline.createInterface({ input, output})

export async function play(){

console.log(':::::::::: GAME STARTING :::::::::::')

let level = await rl.question('\nSelect Level: easy, medium or hard: ')


if(level !== 'easy'|| "medium" || "hard"){
  console.log('Use: easy, medium or hard')
}

const starGame = new StartGame()
const game = starGame.execute(level as any)


let attempts = Number(game.attempts)

while(attempts > 0){
const awnser = await rl.question('What is number (1 - 100)?: ')
const numberCurrent = Number(awnser)

if(numberCurrent === game.secretNumber){
  console.log(`🎉 Congratulations , you wins , the number was ${game.secretNumber}`)
  rl.close()
  return
}

attempts --

if(attempts === 0){
  console.log(`❌ You Lose, try again, the number was: ${game.secretNumber}`)
}else{
  const number = numberCurrent < game.secretNumber ? 'greater ➕':'less ➖'
  console.log(`Incorrect! The number is ${number} then ${numberCurrent}.`)
  console.log(`You have ${attempts} chances left.`)
}

}

rl.close()

}

play()