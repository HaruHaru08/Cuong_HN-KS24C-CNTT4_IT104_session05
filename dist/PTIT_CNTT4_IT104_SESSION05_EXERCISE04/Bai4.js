class _Vehicle {
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
let new_vehice = new _Vehicle(1100, "Xe dien", 2021, "Vinfat");
console.log(`id: ${new_vehice.id},Ten: ${new_vehice.name},Nam san xuat:${new_vehice.year},Hang xe: ${new_vehice.company}`);
//Van in duoc du bao loi khong truy cap duoc vao thuoc tinh year va company 
// do pham vi cua private la chi truy cap duoc khi o trong class con protected la chi truy cap neu la cac class ke thua hoac o trong class
