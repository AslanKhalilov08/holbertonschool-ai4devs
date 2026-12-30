function calculateFinalPrice(price, isMember, couponCode) {
  let finalPrice = price;

  if (isMember) {
    finalPrice = price * 0.9; // 10% member discount
  }

  // Bug: uses assignment (=) instead of strict equality (===)
  // so every customer receives the SAVE20 discount
  if (couponCode = "SAVE20") {
    finalPrice = finalPrice * 0.8;
  }

  return Number(finalPrice.toFixed(2));
}

console.log(calculateFinalPrice(100, false, ""));
console.log(calculateFinalPrice(100, true, "NONE"));
