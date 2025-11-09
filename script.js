
let statu = document.getElementById("status");

// console.log(statu)


function createAccount(initlization,name){
  let balance = initlization;
//   console.log(balance)
return {
    withDraw : (withDrawAmount)=>{
        balance = balance - withDrawAmount;
        // console.log(balance);
         statu.innerHTML = `<span>Success WithDrow</span> <br> Deposite Amount: ${withDrawAmount} <br> Current Balabce ${balance}`

    },
    deposite: (depoAmount)=>{
        balance = balance + depoAmount;
        statu.innerHTML = `<span>Success Deposite</span> <br> Deposite Amount: ${depoAmount} <br> Current Balabce ${balance}`

        
        console.log(balance)
    },
    checkBalance:()=>{
        console.log(`${name} : ${balance}TK`);
    }
}
}

let nazrul = createAccount(100,"Nazrul");
let Robin = createAccount(50,"Robin");
// Robin.deposite(5);
// Robin.deposite(5);
// Robin.deposite(5);
// Robin.deposite(5);


// nazrul.deposite(100);
// // nazrul.withDraw(50);

// nazrul.checkBalance();
// Robin.checkBalance();

// // console.log(createAccount(100))




let depoButton = document.getElementById("depoButton");
let depoAmount = document.getElementById("depoAmount");


let withDrawButton = document.getElementById("withDrawButton");
let withDrawAmount = document.getElementById("withDrawAmount");

// console.log(withDrawAmount.value,withDrawButton)

depoButton.addEventListener("click",()=>{
    
    nazrul.deposite(parseInt(depoAmount.value));
    depoAmount.value = "";
})


withDrawButton.addEventListener("click",()=>{
    nazrul.withDraw(parseInt(withDrawAmount.value))
    withDrawAmount.value = "";
})