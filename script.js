function desabilitarOptions(nomeQuestao){
    let options = document.getElementsByName(nomeQuestao);
    options.forEach(option => {
      if(!option.checked){
        option.disabled = true;
      }
    })
  }

  function playSound(){
    const clickSound = document.getElementById('selecionaSom');
    clickSound.play();
  }

  function submitQuiz(){
    let respostasCorretas = {
      q1: 'B',
      q2: 'D',
      q3: 'B',
      q4: 'D',
      q5: 'D',
      q6: 'B',
      q7: 'C',
      q8: 'C',
      q9: 'C',
      q10: 'B'
    };

    const form = document.getElementById('quiz-form');
    let score = 0;

    for (let key in respostasCorretas){
      let respostaUsuario = form.elements[key].value;
      if(respostaUsuario === respostasCorretas[key]){
        score++;
      }
    }

    const resultado = document.getElementById('resultado');
    let mensagem = "";

    if(score <= 3){
      mensagem = `Você acertou ${score}/10. Precisa melhorar!`;
      document.getElementById('perdeuSom').play();
    } else if(score <= 5){
      mensagem = `Você acertou ${score}/10. Está no caminho, mas pode evoluir!`;
      document.getElementById('meioPerdeuSom').play();
    } else if(score <= 8){
      mensagem = `Você acertou ${score}/10. Muito bom! Continue assim.`;
      document.getElementById('meioGanhouSom').play();
    } else {
      mensagem = `Você acertou ${score}/10. Parabéns!`;
      document.getElementById('venceuSom').play();
    }

    resultado.innerHTML = mensagem;

    document.getElementById('resetButton').disabled = false;
    document.getElementById('submitQuizId').disabled = true;
  }

  function resetQuiz(){
    const form = document.getElementById('quiz-form');
    form.reset();

    let options = document.querySelectorAll('input[type="radio"]');
    options.forEach(option =>{
      option.disabled = false;
    });

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    document.getElementById('submitQuizId').disabled = false;
    document.getElementById('resetButton').disabled = true;
  }
