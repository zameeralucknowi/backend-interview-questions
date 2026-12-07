
function getCart(userId, callback) {
    console.log('getCart: started');
    setTimeout(() => {
          console.log('getCart: ended');
        callback(null, { cartId: 101, cart: ["shirt", "watch"], total: 1000 })
    }, 1000);
}

function processPayment(cart, callback) {
      console.log('processPayment: started');
    setTimeout(() => {
        console.log('processPayment: ended');
        callback(null, { paymentId: 'pay_101', payment: cart.total })
    }, 500);
}

function sendEmail(userId, payment, callback) {
    console.log('sendEmail: started');
    setTimeout(() => {
        console.log('sendEmail: ended');
        callback(null, { userId: userId, payment: payment, result: 'email sent' })
    }, 300)
}

console.log('Order flow begins');
getCart(1, (err, cart) => {
    if (err) return console.error(err);
    console.log('got total :' + cart.total)

    processPayment(cart, function(err, payment) {
        if (err) return console.error(err);
        console.log('got paymentId :' + payment.paymentId);

        sendEmail(1, payment, (err, data) => {
            if (err) return console.error(err);
            console.log('output :' + data.result)
        })
    })
})

console.log('Order flow ends');