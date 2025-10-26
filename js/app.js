// Variáveis
let currentInput = document.querySelector('.currentInput');
let answerScreen = document.querySelector('.answerScreen');
let buttons = document.querySelectorAll('button');
let erasebtn = document.querySelector('#erase');
let clearbtn = document.querySelector('#clear');
let evaluate = document.querySelector('#evaluate');



// Visor da calculadora
let realTimeScreenValue = []

// Limpar
clearbtn.addEventListener("click", () => {

    realTimeScreenValue = [''];
    answerScreen.innerHTML = 0;
    currentInput.className = 'currentInput'
    answerScreen.className = 'answerScreen';
    answerScreen.style.color = " rgba(150, 150, 150, 0.87)";
})

// Função anexada a todos os botões
buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        function calculoExpr(expr){
            try{
                expr = expr.replace(/x/g, "*");
                // para nao aparecer a mensagem de erro quando o ultimo dígito for uma expressão
                if (/[+\-*/%]$/.test(expr)) return '';
                if(/[^0-9+\-*/%.]/.test(expr)) return "Error";

                const f = new Function("return " + expr);
                let resultado = f();

                if(isNaN(resultado)) return "Error";
                return resultado;

            }catch{
                return "Erro";
            }
        }
        

        function attTela(valor) {
            if (valor === "Erro") {
                answerScreen.style.color = "red";
            } else {
                answerScreen.style.color = "white";
            }
            answerScreen.innerHTML = valor;
        }


        // Se o botão clicado não é o botão de apagar
        if(btn.id === 'erase'){
            realTimeScreenValue.pop();
            currentInput.innerHTML = realTimeScreenValue.join('');
            attTela(calculoExpr(realTimeScreenValue.join('')));
            return;
        }
        
        // Limpar tudo
        if(btn.id === 'clear'){
            realTimeScreenValue = [];
            currentInput.innerHTML = '';
            answerScreen.innerHTML = 0;
            answerScreen.style.color = "rgba(150, 150, 150, 0.87)";
        }

        // Botão "="
        if(btn.id === 'evaluate'){
            currentInput.className = 'answerScreen';
            answerScreen.className = 'currentInput';
            attTela(calculoExpr(realTimeScreenValue.join('')));
        }

        if (btn.id !== 'evaluate' && btn.id!=='clear' && btn.id !== 'erase'){
            realTimeScreenValue.push(btn.value);
            currentInput.innerHTML = realTimeScreenValue.join('');
            attTela(calculoExpr(realTimeScreenValue.join('')))
        }

    });
});
