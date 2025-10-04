function openResult(taka, orangePrice, applePrice) {
    const totalCost = orangePrice + applePrice;
    const returnAmount = taka - totalCost;
    return returnAmount;
}

// Example usage:
const taka = 100;           // You have 100 taka
const orangePrice = 30;     // 1 kg of oranges cost 30
const applePrice = 40;      // 1 kg of apples cost 40

const result = openResult(taka, orangePrice, applePrice);
console.log(result);        // Output: 30
