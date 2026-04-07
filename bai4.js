class Phone {
    constructor(phoneCode, name, brand, price) {
        this.phoneCode = phoneCode
        this.name = name
        this.brand = brand
        this.price = price
    }

    get phoneCode() {
        return this.phoneCode;
    }

    set phoneCode(value) {
        this.phoneCode = value
    }

    get name() {
        return this.name;
    }

    set name(value) {
        this.name = value
    }

    get brand() {
        return this.brand;
    }

    set brand(value) {
        this.brand = value
    }

    get price() {
        return this.price;
    }

    set price(value) {
        this.price = value
    }

    hello() {
        console.log("hi")
    }
}



