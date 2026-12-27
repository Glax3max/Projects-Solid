enum paymentType {
    creditcard = 'creditcard',
    paytm = 'paytm',
    cash = 'cash',
    other = 'other',
}

interface IPaymentProcessor {
    processPayment(amount:number):void;
}


class CreditCard implements IPaymentProcessor {
    processPayment(amount:number):void {
        console.log(`Processint payment of ${amount} using un credit card payment method`);
    }  
}

class Paytm implements IPaymentProcessor {
    processPayment(amount:number):void {
        console.log(`Processint payment of ${amount} using un paytm payment method`);
    }
}


class PaymentProcessor {

    processor: IPaymentProcessor;

    constructor(paymentProcessor:IPaymentProcessor) {
        this.processor = paymentProcessor;
    }
    processPayment(amount:number) {
        this.processor.processPayment(amount);
    }
}

const creditCardPayment = new CreditCard();
const paytm = new Paytm();
const paymentProcessing = new PaymentProcessor(paytm);
paymentProcessing.processPayment(266);