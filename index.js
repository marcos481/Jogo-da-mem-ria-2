const readline = require('readline-sync');
const chalk = require('chalk');

// 🎴 Emojis (8 pares)
const emojis = ['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼'];
let cartas = [...emojis, ...emojis];

// 🔀 Embaralhar
cartas.sort(() => Math.random() - 0.5);

// 👁️ Estado
let reveladas = Array(16).fill(false);
let jogadas = 0;

// 🎬 Tela inicial
function telaInicial() {
  console.clear();
  console.log(chalk.yellow(`
==================================================
🧠  JOGO DA MEMÓRIA NO TERMINAL
==================================================
`));

  console.log(`
   [ 🐶 ] [ 🐱 ] [ ❓ ] [ ❓ ]
   [ 🐼 ] [ 🐰 ] [ ❓ ] [ ❓ ]
   [ ❓ ] [ ❓ ] [ 🐶 ] [ 🐱 ]
   [ ❓ ] [ ❓ ] [ 🐼 ] [ 🐰 ]
`);

  console.log(chalk.green("🎯 Encontre todos os pares!"));
  console.log(chalk.cyan("🕹️ Escolha cartas de 1 a 16"));
  console.log(chalk.magenta("\n👨‍💻 Marcos Oliveira"));
  console.log(chalk.yellow("\n=================================================="));

  readline.question("\nPressione ENTER para começar...");
}

// 🎮 Mostrar tabuleiro
function mostrarTabuleiro() {
  console.clear();
  console.log(chalk.blue("🧠 JOGO DA MEMÓRIA\n"));

  for (let i = 0; i < cartas.length; i++) {
    if (reveladas[i]) {
      process.stdout.write(chalk.green(` ${cartas[i]} `));
    } else {
      process.stdout.write(chalk.gray(` ${i + 1} `));
    }

    if ((i + 1) % 4 === 0) console.log("\n");
  }
}

// 🏁 Vitória
function venceu() {
  return reveladas.every(v => v);
}

// 🎯 Jogada
function jogar() {
  mostrarTabuleiro();

  let escolha1 = readline.questionInt("Escolha a 1ª carta: ") - 1;
  let escolha2 = readline.questionInt("Escolha a 2ª carta: ") - 1;

  if (escolha1 === escolha2) {
    console.log(chalk.red("⚠️ Escolha cartas diferentes!"));
    readline.question("ENTER...");
    return;
  }

  console.log(`\nVocê virou: ${cartas[escolha1]} e ${cartas[escolha2]}`);

  if (cartas[escolha1] === cartas[escolha2]) {
    console.log(chalk.green("✅ Par encontrado!"));
    reveladas[escolha1] = true;
    reveladas[escolha2] = true;
  } else {
    console.log(chalk.red("❌ Não é par!"));
  }

  jogadas++;
  readline.question("ENTER...");
}

// 🚀 Execução
telaInicial();

while (!venceu()) {
  jogar();
}

// 🎉 Final
console.clear();
mostrarTabuleiro();
console.log(chalk.green(`🎉 Você venceu em ${jogadas} jogadas!`));