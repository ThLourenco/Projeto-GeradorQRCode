// seleçao de elementos
const multiplicationForm = document.querySelector("#multiplication-form");
const numberInput = document.querySelector("#number");
const multiplicationInput = document.querySelector("#multiplicador");

const multiplicationTable = document.querySelector("#multiplication-operations")

const multiplicationTitle = document.querySelector("#multiplication-title span")

//funçoes
const createTable = (number, multiplicationNumber) =>{
    multiplicationTable.innerHTML = "";

    for( i =1; i <= multiplicationNumber; i++){
        const result = number * i;
        
        const templat = `<div class="row">
        <div class="operation"> ${number} x ${i} = </div>
        <div class="result">${result}</div>`;
    
         const parse = new DOMParser()
         const htmlTemplate = parse.parseFromString(templat, "text/html");

         const row = htmlTemplate.querySelector(".row");
         multiplicationTable.appendChild(row)
    
    }

    multiplicationTitle.innerText = number;
}

//eventos
multiplicationForm.addEventListener("submit", (e)=>{
    e.preventDefault(); //quando eu clico no botao ele nao envia ele nao vai carregar a pagina

    const multiplicationNumber = +numberInput.value; // + isso vai fazer com que retorne interiro

    const multiplicatorNumber = +multiplicationInput.value;

    if(!multiplicationNumber || !multiplicatorNumber)return; //validaçao

    console.log(multiplicationNumber, multiplicatorNumber);

    createTable(multiplicationNumber, multiplicatorNumber);

});

 