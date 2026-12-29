function findMaxPrice(prices) {
    if (prices.length === 0) {
        return null;
    }
    let max = prices[0];
    for (let i = 1; i < prices.length; i++) {
        if (prices[i] > max) {
            max = prices[i];
        }
    }
    return max;
}

const cartPrices = [12, 45, 7, 89, 23];
console.log("Most expensive item:", findMaxPrice(cartPrices));

const discounts = [-5, -10, -2];
console.log("Highest discount value:", findMaxPrice(discounts));