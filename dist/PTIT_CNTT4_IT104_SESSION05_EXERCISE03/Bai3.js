class Employee {
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo() {
        console.log(`Ten: ${this.name},Ten cong ty: ${this.company},So dien thoai: ${this.phone}`);
    }
}
let new_Employee1 = new Employee("Dat", "Apple", "0922223333");
let new_Employee2 = new Employee("Duy", "Tencent", "0925633695");
new_Employee1.printInfo();
new_Employee2.printInfo();
