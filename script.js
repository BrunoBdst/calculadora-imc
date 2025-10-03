function calcImc() {
  const inputWeight = document.getElementById("input-weight");
  const inputHeight = document.getElementById("input-height");

  const valueWeight = Number(inputWeight.value);
  const valueHeight = Number(inputHeight.value);

  let message = document.querySelector(".msg");

  if (valueWeight <= 0 || valueHeight <= 0) {
    message.style.display = "block";
    message.textContent = "[Error] Valor Inválido";
    message.style.color = "red";

    setTimeout(() => {
      message.style.display = "none";
    }, 1000);
  } else {
    const IMC = valueWeight / valueHeight ** 2;
    let containerRes = document.querySelector(".container-res-imc");

    containerRes.innerHTML = "";

    let resIMC = document.createElement("p");
    resIMC.classList.add("res-imc");
    resIMC.textContent = `${IMC.toFixed(1)}`;

    containerRes.appendChild(resIMC);

    if (IMC < 18.5) {
      message.textContent = "Magreza";
      message.style.color = "black";
      message.style.display = "block";
    } else if (IMC >= 18.5 && IMC <= 24.9) {
      message.textContent = "Saudável";
      message.style.color = "black";
      message.style.display = "block";
    } else if (IMC >= 25 && IMC <= 29.9) {
      message.textContent = "Sobrepeso";
      message.style.color = "black";
      message.style.display = "block";
    } else if (IMC >= 30 && IMC <= 34.9) {
      message.textContent = "Obesidade Grau 1";
      message.style.color = "black";
      message.style.display = "block";
    } else if (IMC >= 35 && IMC <= 39.9) {
      message.textContent = "Obesidade Grau 2";
      message.style.color = "black";
      message.style.display = "block";
    } else {
      message.textContent = "Obesidade Grau 3";
      message.style.color = "black";
      message.style.display = "block";
    }

    setTimeout(() => {
      message.style.display = "none";
    }, 1000);
  }
}

function clearValue() {
  document.getElementById("input-weight").value = "";
  document.getElementById("input-height").value = "";
  document.querySelector(".container-res-imc").innerHTML = "";
}
