const container = document.querySelector(".container");
const qrCodeBtn = document.querySelector("#qr-form button");

const qrCodeInput = document.querySelector("#qr-form input")

const qrCodeImg = document.querySelector("#qr-code img")
//events
function generateQrCode(){
    const qrCodeInputValue = qrCodeInput.value;

    if(!qrCodeInputValue) return;

    qrCodeBtn.innerText = "Gerando codigo..."

    qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCodeInputValue}`
     //container.classList.add("active")}; ESTUDAR DEPOIS
     qrCodeImg.addEventListener("load", () => {
        container.classList.add("active");
        qrCodeBtn.innerText = "Codigo Criado!"

     })

}

qrCodeBtn.addEventListener("click", ()=>{
    generateQrCode()
})

qrCodeInput.addEventListener("keydown", (e) =>{
    if(e.code === "Enter"){
        generateQrCode()
    }
}
)

//limpar area do QEcode
qrCodeInput.addEventListener("keyup", () => {

    if(!qrCodeInput.value){
    container.classList.remove("active")
    qrCodeBtn.innerText = "Gerar QR Code";
    }
})