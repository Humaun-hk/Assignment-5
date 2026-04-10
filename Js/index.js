// First card work
document.getElementById('first-donate-btn').addEventListener('click',function(){
    var first = getInputVale('first-input');
    var amountVlu = getAmountValue('first-card-amnt');
    var mainAmount = getAmountValue('main-amount')
    
    if(first>0 && first<amountVlu){
        var subTrac = (amountVlu-first);
        document.getElementById('first-card-amnt').innerText = subTrac;

        var newBalance = (mainAmount+amountVlu);
        document.getElementById('main-amount').innerText = newBalance;

        const history = document.createElement('div');
        history.className = "border p-6 rounded-xl shadow-sm bg-white mb-4";
        const now = new Date();

        history.innerHTML = `
            <h3 class="text-lg font-bold">${first} Taka is Donated for Flood at Noakhali, Bangladesh</h3>
            <p class="text-gray-500 mt-2">Date : ${now.toString()}</p>
        `;

        document.getElementById('history-div').appendChild(history);

        document.getElementById('first-input').value = "";
    }
    else{
        alert('Please input correct amount');
    }
    
})

// Second card work
document.getElementById('second-donate-btn').addEventListener('click',function(){
    var second = getInputVale('second-input');
    var secondVlu = getAmountValue('second-card-amnt');
    var mainAmount = getAmountValue('main-amount')

    if(second>0 && second<secondVlu){
        var secondSub = (secondVlu-second);
        document.getElementById('second-card-amnt').innerText = secondSub;

        var newBalance = (mainAmount+secondVlu);
        document.getElementById('main-amount').innerText = newBalance;

        const historyItem = document.createElement('div');
        historyItem.className = "border p-6 rounded-xl shadow-sm bg-white mb-4";
        const now = new Date();

        historyItem.innerHTML = `
            <h3 class="text-lg font-bold">${second} Taka is Donated for Flood Relief in Feni, Bangladesh</h3>
            <p class="text-gray-500 mt-2">Date : ${now.toString()}</p>
        `;

        document.getElementById('history-div').appendChild(historyItem);

        document.getElementById('second-input').value = "";
    }
    else{
        alert('Please input correct amount');
    }
})

// Third card work
document.getElementById('third-donate-btn').addEventListener('click',function(){
    var third = getInputVale('third-input');
    var thirdVlu = getAmountValue('third-card-amnt');
    var mainAmount = getAmountValue('main-amount')
    
    var thirdSub = (thirdVlu-third);
    document.getElementById('third-card-amnt').innerText = thirdSub;

    var newBalance = (mainAmount+thirdVlu);
    document.getElementById('main-amount').innerText = newBalance;

    var thirdHistory = document.createElement('div');
    thirdHistory.classList = "border p-6 rounded-xl shadow-sm bg-white mb-4";

    var now = new Date()
    thirdHistory.innerHTML = `
            <h3 class="text-lg font-bold">${third} Taka is Donated for Injured in the Quota Movement, Bangladesh</h3>
            <p class="text-gray-500 mt-2">Date : ${now.toString()}</p>
            `;
    
    document.getElementById('history-div').appendChild(thirdHistory);

    document.getElementById('third-input').value = "";
})

// Donation Section
document.getElementById('donation-btn').addEventListener('click',function(){
    document.getElementById('history-btn').classList.remove('bg-[#B4F461]');

    this.classList.add('bg-[#B4F461]')
    showItemById('donation-div');
})

// History Section
document.getElementById('history-btn').addEventListener('click',function(){
    document.getElementById('donation-btn').classList.remove('bg-[#B4F461]');

    this.classList.add('bg-[#B4F461]');
    showItemById('history-div');
})

