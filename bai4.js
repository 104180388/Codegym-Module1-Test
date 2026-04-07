class Phone {
    constructor(phoneCode, name, brand, price) {
        this._phoneCode = phoneCode
        this._name = name
        this._brand = brand
        this._price = price
    }

    get phoneCode() {
        return this._phoneCode;
    }

    set phoneCode(value) {
        this._phoneCode = value
    }

    get name() {
        return this._name;
    }

    set name(value) {
        this._name = value
    }

    get brand() {
        return this._brand;
    }

    set brand(value) {
        this._brand = value
    }

    get price() {
        return this._price;
    }

    set price(value) {
        this._price = value
    }

    hello() {
        console.log("hi")
    }
}

let phoneList = []

function addPhone() {
    let phoneCode = document.getElementById("phoneCode").value
    let name = document.getElementById("name").value
    let brand = document.getElementById("brand").value
    let price = parseInt(document.getElementById("price").value)
    phoneList.push(new Phone(phoneCode, name, brand, price))

    let phoneTable;
    phoneTable = "<table border='1' width='300' cellspacing='0' cellpadding='3'>" + "<tr>" + "<td>" + 'Mã Điện thoại' + "</td>" +
        "<td>" + 'Tên điện thoại' + "</td>" +
        "<td>" + 'Hãng điện thoại' + "</td>" +
        "<td>" + 'Giá điện thoại(VND)' + "</td>" +
        "</tr>"
    for (i = 0; i < phoneList.length; i++) {
        phoneTable = phoneTable + "<tr>";

    }
    phoneTable = phoneTable + "</table>";
}

console.log(phoneList)