function calc_amt(){
    let oldH3 = document.getElementsByClassName("h3tag")[0];
    const bill_amount = document.getElementsByClassName("bill-amt")[0].value;
    const tip_amount = document.getElementsByClassName("tip-amt")[0].value;
    const total = Number(bill_amount) + Number(tip_amount);
    oldH3.innerText = `Total amount you need to pay : $${total}`;
}