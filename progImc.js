
let resposta = document.getElementById('resposta')

  function classificarIMC(imc){
    // observar tabela do IMC
    if(imc >= 0 && imc < 18.5){
        return 'Magreza'
    }else if (imc >= 18.5 && imc < 25.0){
        return 'Normal'
    }else if (imc >= 25 && imc < 30){
        return 'sobrepeso'
    }else if (imc >= 30 && imc <= 40){
        return 'Obsidade'
    }else if (imc > 40){
        return 'Obsidade Grave'
    }else{
        return 'Dados Invalidos'
    }





    if(imc > 30 && imc < 40){
        return `Obesidade`
    }
  }
 
 
  function calcularIMC(peso, altura){
    // imc = (peso / altura x altura)
    let imc = peso / (altura * altura)
    return imc
  }
  
  
  
  function principal(){

    // leitura de dados
    let peso = Number(document.getElementById(`peso`).value)
    let altura = Number(document.getElementById(`altura`).value)
    
    let imc = calcularIMC(peso, altura)
    let resultado = classificarIMC(imc)
    // processamento do problema

    // imprimir a resposta dos dados
    console.log(imc.toFixed(2))
    console.log(resultado)

        resposta.innerHTML = ``
        resposta.innerHTML += `O seu IMC é de: ${imc.toFixed(2)}><br`
        resposta.innerHTML += `${resultado}`
  }

  


