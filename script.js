const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertBtn = document.getElementById("convertBtn");
const result = document.getElementById("result");

const swapBtn = document.getElementById("swapBtn");


// 交換貨幣功能
swapBtn.addEventListener("click", () => {

    let temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;

    toCurrency.value = temp;
});


// 轉換按鈕
convertBtn.addEventListener("click", convertCurrency);


// 非同步 function
async function convertCurrency(){

    const amount = Number(amountInput.value);

    const from = fromCurrency.value;

    const to = toCurrency.value;


    // 輸入檢查
    if(amountInput.value === "" || amount <= 0){

        result.textContent = "請輸入正確金額";

        return;
    }


    // loading
    result.textContent = "查詢中...";


    try{

        // API
        const url = `https://api.frankfurter.dev/v2/rate/${from}/${to}`;

        // fetch
        const response = await fetch(url);


        // API失敗
        if(!response.ok){

            throw new Error("API 錯誤");
        }

        // JSON
        const data = await response.json();

        // 取得匯率
        const rate = data.rate;

        // 計算結果
        const total = amount * rate;

        // 顯示結果
        result.innerHTML = `
            ${amount} ${from} = 
            ${total.toFixed(2)} ${to}
            <br><br>
            匯率：1 ${from} = ${rate} ${to}
        `;

    }catch(error){

        console.log(error);

        result.textContent = "查詢失敗，請稍後再試";

    }

}