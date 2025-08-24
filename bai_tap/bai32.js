let nhapMang = (n) => {
  let arr = [];
  for (i = 0; i < n; i++) {
    input = Number(prompt("Nhập giá trị phần tử thứ " + i + ":"));
    arr.push(input);
  }
  return arr;
};
let xuatMang = (arr) => {
  for (element of arr) {
    console.log(element);
  }
};
let daoNguoc = (arr) => {
  arr.reverse();
  console.log("Mảng sau khi đảo ngược là");
  xuatMang(arr);
};
let sapXep = (arr) => {
  arr.sort((a, b) => a - b);
  console.log("Mang sau khi sắp xếp tăng dần là");
  xuatMang(arr);
};
let tinhTong = (arr) => {
  return arr.reduce((Tong, value, index, arr) => (Tong += value), 0);
};
let n = Number(prompt("nhập số phần tử của mảng"));
let arr = nhapMang(n);
xuatMang(arr);
daoNguoc(arr);
sapXep(arr);
console.log("Tong các phần tử của mảng là: " + tinhTong(arr));
let m = Number(prompt("Nhập phần tử cu muốn tìm"));
console.log(arr.includes(m));
