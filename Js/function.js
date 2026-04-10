function getInputVale(id){
    var inputValue = document.getElementById(id).value;
    var firstConvt = parseFloat(inputValue);
    return firstConvt;
}

function getAmountValue(id){
    var amntValue = document.getElementById(id).innerText;
    var amntConvt = parseFloat(amntValue);
    return amntConvt;
}

function showItemById(id){
    document.getElementById('donation-div').classList.add('hidden');
    document.getElementById('history-div').classList.add('hidden');

    document.getElementById(id).classList.remove('hidden');
}