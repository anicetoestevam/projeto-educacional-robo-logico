

// CONFIGURAÇÃO DO JOGO

const gridSize = 5;
let robotPos = { x: 0, y: 0 };
const targetPos = { x: 4, y: 4 };
const obstaclePos = { x: 2, y: 2 };
let commands = [];
let isExecuting = false;

// RENDERIZA O TABULEIRO

function renderBoard() {
    const board = document.getElementById('game-board');
    board.innerHTML = '';
    
    for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            
            if (x === robotPos.x && y === robotPos.y) {
                cell.textContent = '🤖';
                cell.style.backgroundColor = '#d4e6f1';
            }
            else if (x === targetPos.x && y === targetPos.y) {
                cell.textContent = '🏫';
                cell.style.backgroundColor = '#d5f5e3';
            }
            else if (x === obstaclePos.x && y === obstaclePos.y) {
                cell.textContent = '🌳';
            }
            
            board.appendChild(cell);
        }
    }
}

// ADICIONA COMANDO À FILA

function addCommand(dir) {
    if (isExecuting || commands.length >= 15) return;
    commands.push(dir);
    updateCommandList();
}

// ATUALIZA A VISUALIZAÇÃO DOS COMANDOS

function updateCommandList() {
    document.getElementById('command-list').textContent = commands.join(' ');
}

// EXECUTA O ALGORITMO PASSO A PASSO

async function executeCommands() {
    if (commands.length === 0 || isExecuting) return;
    isExecuting = true;
    document.getElementById('message').textContent = 'Executando...';
    document.getElementById('message').className = '';

    const startPos = { ...robotPos };

    for (let i = 0; i < commands.length; i++) {
        await new Promise(r => setTimeout(r, 600));
        
        const cmd = commands[i];
        let newX = robotPos.x;
        let newY = robotPos.y;

        if (cmd === '⬆️') newY--;
        if (cmd === '⬇️') newY++;
        if (cmd === '⬅️') newX--;
        if (cmd === '➡️') newX++;

        if (newX < 0 || newX >= gridSize || newY < 0 || newY >= gridSize) {
            showMessage('Ops! O robô bateu na parede. Tente de novo!', 'error');
            robotPos = startPos;
            renderBoard();
            isExecuting = false;
            return;
        }
        
        if (newX === obstaclePos.x && newY === obstaclePos.y) {
            showMessage('Ops! O robô bateu na árvore. Tente de novo!', 'error');
            robotPos = startPos;
            renderBoard();
            isExecuting = false;
            return;
        }

        robotPos = { x: newX, y: newY };
        renderBoard();
    }

    if (robotPos.x === targetPos.x && robotPos.y === targetPos.y) {
        showMessage('🎉 Parabéns! O robô chegou à escola!', 'success');
    } else {
        showMessage('O robô parou, mas não chegou na escola. Tente de novo!', 'error');
        robotPos = startPos;
        renderBoard();
    }
    isExecuting = false;
}

// MENSAGENS DE FEEDBACK INLINE

function showMessage(text, type) {
    const msgEl = document.getElementById('message');
    msgEl.textContent = text;
    msgEl.className = type;
}

// RESETA O JOGO

function resetGame() {
    robotPos = { x: 0, y: 0 };
    commands = [];
    isExecuting = false;
    updateCommandList();
    renderBoard();
    document.getElementById('message').textContent = '';
}

// INICIALIZA O JOGO

window.onload = function() {
    renderBoard();
};
