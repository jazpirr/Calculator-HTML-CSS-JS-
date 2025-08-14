document.getElementById("total").setAttribute("readonly", "readonly");

function calc(){

    let total = 0;
    let valid = true;

    for(let i = 1; i <= 4; i++){
        let num = document.getElementById("num" + i).value.trim();
        if (num !== "" && isNaN(parseInt(num, 10))) {
            valid = false;
            alert("Make sure all inputs are valid! (Numbers)");
            break;
        }
    }
    
    if(valid){
        for(let i = 1; i <= 4; i++){
        let num =document.getElementById("num" + i).value;
        if (num !== "") {
            total += parseInt(num);
        }
    }
    document.getElementById("total").value = total;
    document.getElementById("fclear").removeAttribute("disabled")
    }
    
}

function clearr(){
    for(let i = 1; i <= 4; i++){
        document.getElementById("num" + i).value="";
    }
    document.getElementById("total").value=""
    document.getElementById("fclear").setAttribute("disabled",true);
}