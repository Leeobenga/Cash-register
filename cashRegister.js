let price = 19.5;
let cid = [
  ['PENNY', 0.5],
  ['NICKEL', 0],
  ['DIME', 0],
  ['QUARTER', 0],
  ['ONE', 0],
  ['FIVE', 0],
  ['TEN', 0],
  ['TWENTY', 0],
  ['ONE HUNDRED', 0]
];
const customerCash = document.getElementById('cash');
const purchaseBtn = document.getElementById('purchase-btn');
const total = document.getElementById('total-cash');
const customerChange = document.getElementById('change-due');
const updatedCid = document.getElementById('change-in-drawer');
let combinedArr = [];
let noDecimalCid = cid.map(([denom, amount]) => [denom, Math.round(amount * 100)]);

const displayCid = () => {  
  updatedCid.innerHTML =  '';
  noDecimalCid.forEach(([denom, amount]) => {
    updatedCid.innerHTML += `<p>${denom}: $${amount / 100}</p>`;
});
}; 

const denomValues = [1, 5, 10, 25, 100, 500, 1000, 2000, 10000];

const getChangeArr = (num) => {    
 let balance = num;
 let changeDueArr = [];
 let copiedCid = [...noDecimalCid];
 
 for (let i = noDecimalCid.length -1; i >= 0; i--){
  const denomValue = noDecimalCid[i][1];  

  if (balance >= denomValues[i] && denomValue > 0){
    let amountToDeduct = Math.min(Math.floor(balance / denomValues[i]) * denomValues[i], denomValue);
    console.log(amountToDeduct);

    if (amountToDeduct > 0){
      balance -= amountToDeduct;
      noDecimalCid[i][1] -= amountToDeduct;
      changeDueArr.push([noDecimalCid[i][0], amountToDeduct / 100])
    }   
  }  
 }
 if (balance > 0){
  noDecimalCid = copiedCid;
  return 'INSUFFICIENT_FUNDS';
 }
 
 return changeDueArr;
};

const updateCashRegister = (changeDue) => {
  const drawerTotal = noDecimalCid.reduce((acc, [_, amount]) => acc + amount, 0);   
  let status = 'OPEN';
  
  if (drawerTotal < changeDue){
    status = 'INSUFFICIENT_FUNDS';
    customerChange.innerText = `${status}`;
    return;
  }else if (drawerTotal === changeDue){
    status = 'CLOSED';
  }

  const changeDueArr = getChangeArr(changeDue);
  if (changeDueArr === 'INSUFFICIENT_FUNDS') {
    status = 'INSUFFICIENT_FUNDS';
    customerChange.innerText = `Status: ${status}`;
    return;
  }
  customerChange.innerHTML = `Status: ${status}<br />`;
  changeDueArr.forEach(el => {
    customerChange.innerHTML += `${el[0]}: $${el[1]}<br />`
  });
  
  displayCid(); 
};

purchaseBtn.addEventListener('click', () => {  
  const cashInCents = Math.round(Number(customerCash.value) * 100);
  const priceInCents = Math.round(price * 100);
  const changeDue = cashInCents - priceInCents;
  console.log(changeDue);

  if (cashInCents < priceInCents){
    alert('customer does not have enough money to purchase the item')
    return;
  }

  if (cashInCents === priceInCents){
    customerChange.innerText = 'No change due - customer paid with exact cash';
    return;
  }

  updateCashRegister(changeDue); 
});


