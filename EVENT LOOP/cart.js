// PROMISE CHAINING
function createOrder(cart) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("Order created:", cart);
      resolve({ orderId: 123, cart });
    }, 1000);
  });
}

function processPayment(order) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("Payment processed for order:", order.orderId);
      resolve({ paymentId: "pay_500", order });
    }, 1000);
  });
}

function generateReceipt(payment) {
  return new Promise(resolve => {
    setTimeout(() => {
      console.log("Receipt generated for payment:", payment.paymentId);
      resolve("Receipt#700");
    }, 1000);
  });
}
createOrder(["Course X", "Course Y"])
  .then(processPayment)
  .then(generateReceipt)
  .then(receipt => console.log("Final:", receipt));
