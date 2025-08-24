/*
- xuất hiện lên trang web
    alert("Nội dung");
- Báo ở màn hìn consol
    console.log(".....");
- hiển thị dòng nhập liệu->trả về 1 gt
    let a = prompt("mời nhập tên");
-kiểm tra kiểu dữ liệu: typeof du_lieu
ktra xem có phải NaN không:Number.isNaN(value);
- xuất dữ liệu với biến

    console.log("Căn bậc 2 của số " + soA + " là: " + soB);
    console.log("Căn bậc 2 của số ", soA + " là: ", soB);
    console.log(`Căn bậc 2 của số ${soA} là: ${soB}`);
    console.log(`Căn bậc 2 của số %s là: %s`, soA, soB);
- ép kiểu dữ liệu
    + ép sang kiểu nguyên,float: parse_Kieudulieu();
    + đơn giản hơn dùng hàm Number();
- các phép so sanh 
    + ==: kh qtam kieu dữ liệu, ngầm định ép kiểu dữ liệu và === thì ngược lại
    + !=: kh qtam kieu dữ liệu, ngầm định ép kiểu dữ liệu và !== thì ngược lại
        console.log(soA == soB);
        console.log(typeof soA);
        console.log(typeof soB);
- Các hàm toán học: Math.ten_ham
    f.toFixed(x):Làm tròn ến x đnn vị
    Math.max(x1,x2,x3,..):Tìm giá trị ax    
- Trong JavaScript, một số giá trị được coi là "falsy" (giá trị sai)
Những giá trị này khi được chuyển đổi thành kiểu Boolean → sẽ mang giá trị false
Ngược lại, các giá trị không phải là "falsy" được coi là "truthy" (giá trị đúng).
false: Giá trị Boolean false luôn là "falsy".
    0: Số không (0) được coi là "falsy".
    -0: Số âm không (-0) cũng là "falsy".
    0n: Số BigInt không (0n) cũng là "falsy".
    "": Chuỗi rỗng (không có ký tự nào) cũng là "falsy".
    null: Giá trị null được coi là "falsy".
    undefined: Giá trị undefined cũng là "falsy".
    NaN Giá trị NaN (Not-a-Number) được coi là "falsy".
- Hàm
    Khai báo function declaration : function tenHam(){
    //ma lenh
        return trả về giá trị
        kh có return trả về undefined
    }
    Khai báo function declaration: let tenBien=function()
        gọi hàm bằng tên biến()
    Arrow Function(hàm mũi tên): let tenHam=(a,b)=> a*b;
        bỏ function và thay return bằng =>
- string
        Cắt chuỗi
            +s.alice(start,end):qtam thứ tự truyền vào, số âm thì đếm từ cuối chuỗi 
            +s.subtring(start,end):kh qtam thứ tự truyền vào(số nhỏ đứng trước),chuyển số âm thành 0
        Xóa khoảng trắng
            +trim(): cả 2 đầu
            +trimEnd(): cuối
            +trimStart(): Đầu
        s.concat(s1,s2,...): nối s1 s2 vào s
        toUpCase(): chuyển chuỗi sang in hoa
        toLowCase(): chuyển sang thg
        charAt(index): trả về chuỗi ở vị trí index
        replace(old,new): tìm old đầu trong chuỗi và thay bằng new để thay thế tất cả  thì vt /old/g
        repeat(count): lặp lại chuỗi count lần
        tim kiem
            indexOf(gt,index): xuất hiện đầu từ 0 đến index
            lastIndexOf(gt,index): xuất hiện cuối cùng trong chuỗi
            includes(gt,index):ktra chuỗi con
        startsWith(value,index): ktra chuỗi có bắt đầu bằng value không, index:vt bắt đầu tìm kiếm
        endsWith(value,index):index vị trí kết thúc
        slip(seperator,index): tách chuỗi trả về mảng seperator: chuỗi để xác định vị trí cắt
- Thời gian
        tạo đối tượng: newDate()-lấy thời gian khi tạo
        lấy ngày tháng năm: get_giatri()- năm: FullYear, tháng:getMonth()+1 do tháng bắt đầu từ 0
        thay đổi thời gian:
            +./img/set_ngay_thang
            +sử dụng set... (giống set 1 đối tg trong Java)
        xuất ngày tháng năm: sử dụng toLocaleDateString hoặc gử dụng get...
        thực hiện hàm sau 1 khoảng thời gian nhất định: setTimeout(tenham,thoi_gian_delay,các đối số của hàm)
        thực hiện hàm lặp đi lặp lại sau khoảng thời gian cố định: setInterval(giống setTimeout)
 */
//tính tuối
/*
function tinhTuoi() {
  while (true) {
    namSinh = Number(prompt(`Nhap tuổi của bạn`));
    if (Number.isNaN(namSinh)) {
      alert("Tuổi không hợp lệ vui lòng nhập lại +1");
      continue;
    }

    if (namSinh <= 0) {
      alert("Tuổi không hợp lệ vui lòng nhập lại+2 ");
      continue;
    } else return;
  }
}
tinhTuoi();
let date = new Date();
alert("Tuoi cua ban la " + (date.getFullYear() - namSinh));
*/
//Đếm thời gian
/*
function count_the_time(minutes) {
  alert("Thời gian làm bài là " + minutes + " phút");
  let seconds = minutes * 60;
  let count_the_time_intervel = setInterval(function () {
    let minuteLeft = Math.floor(seconds / 60); //làm tròn xuống
    let secondLeft = seconds % 60;
    let secondsFomart = secondLeft < 10 ? "0" : "";
    console.log(minuteLeft + ":" + secondsFomart + secondLeft);
    seconds--;
  }, 1000);
}
let input = Number(prompt("Mời nhập"));
count_the_time(input);
*/
/*
- Array
    khai báo: let aray=[] | let aray=new Array();
    1. concat():    Nối mảng hiện tại với mảng khác và trả về một mảng mới.
    2. push():      Thêm một hoặc nhiều phần tử vào cuối mảng gốc.
    3. unshift():   Thêm một hoặc nhiều phần tử vào đầu mảng gốc.
    4. pop():       Loại bỏ phần tử cuối cùng của mảng và trả về phần tử đã bị loại bỏ.
    5. shift():     Loại bỏ phần tử đầu tiên của mảng và trả về phần tử đã bị loại bỏ.
    6. slice():     Tạo một bản sao của mảng → lưu sang 1 vùng nhớ mới.
    7. includes() : Kiểm tra xem một mảng có chứa một giá trị cụ thể hay không.
                    Trả về true nếu có và false nếu không.
    8. indexOf():   Trả về vị trí index của phần tử xuất hiện lần đầu tiên trong mảng nếu tìm thấy.
                     Trả về -1 nếu không tìm thấy.

    9. lastIndexOf():    Trả về vị trí index của phần tử xuất hiện lần cuối cùng trong mảng nếu tìm thấy.
                     Trả về -1 nếu không tìm thấy.

    10. reverse():   Đảo ngược thứ tự của các phần tử trong mảng gốc.
                     Nó thay đổi mảng gốc và không tạo ra mảng mới.

    11. join(separator): Nối các phần tử trong mảng thành chuỗi, theo ký tự phân tách 'separator'.
                     Nếu bỏ trống sẽ mặc định là dấu phẩy.
                     Phương thức này không thay đổi mảng gốc.VD: arr1[1 2 3]->string=arr1.join()=1,2,3
                     splice() là một công cụ mạnh mẽ cho việc thay đổi cấu trúc của mảng

    12.array.splice(start, deleteCount, item1, item2, ...);
            start: Chỉ định vị trí bắt đầu thay đổi mảng. Nếu là một số âm, nó sẽ được tính từ cuối mảng.
            deleteCount: Số nguyên chỉ định số lượng phần tử sẽ bị loại bỏ từ mảng, bắt đầu từ vị trí start.
                (Nếu deleteCount là 0, không có phần tử nào bị loại bỏ.)
            item1, item2, ...: Các phần tử mới sẽ được thêm vào mảng từ vị trí start.
                 VD: Loại bỏ phần tử từ mảng:
                        let arr11 = [1, 2, 3, 4, 5];
                        arr11.splice(2, 1); // Loại bỏ 1 phần tử từ vị trí 2
                        console.log(arr11); // Output: [1, 2, 4, 5]
    13. Toán tử spreed: ... cho phép duyệt qua tất cả cá phần tử giúp
            + tạo bản sao của mảng vd let m2=[...m1]
            + truyền đối số vào hàm vd let result=sum(...number); tách lần lượt vt của mảng number với number là mảng chứa gt tham số hàm sum
            + nối mảng let arr=[...ar1,...ar2]
            + tạo mảng mới với thêm phần tử [...m3,4] nối 4 vào mảng
            + chuyển đổi interable thành mảng
    14. sort: cú pháp- arr.sort(function)
            + nếu không có function thì sắp xếp theo thứ tự tăng dần của bảng mã unicode nếu slg kí tự khác nhau thì dựa vào từng kí tự đầu
            + nếu có function=> ./img/function
    15. reduce():Dựa trên một hàm xử lý → tính toán và trả về một giá trị duy nhất sau tính toán
        khai báo: array.reduce(function, initialValue) +function: Một hàm để thực thi cho từng phần tử trong mảng
                                                       +initialValue: Giá trị khởi tạo, nếu không có thì accumulator lấy giá trị đầu để khởi tạo tính bắt đầu từ ptu t2
        -function(accumulator, currentValue, [currentIndex], [array]):
        accumulator: Giá trị tích lũy, được cập nhật sau mỗi lần gọi hàm.
            + currentValue: Giá trị hiện tại đang xử lý trong mảng.
            + currentIndex (Tùy chọn): Chỉ số của phần tử đang xử lý.
            + array (Tùy chọn): Mảng đang được reduce.
    16. filter(): giống reduce nhưng trả về hàm thỏa man function
- object_methods:   .img
-contructor: funtion tem_ham(x,y,z).... giong java
*/
// ==================================================================
/*
    1. innerHTML
        - Trả về toàn bộ HTML bên trong phần tử (bao gồm cả thẻ con).
        - Có thể gán giá trị để thay đổi nội dung và cả cấu trúc HTML bên trong.
    2. getElementsByTagName(tagName): Trả về 1 mảng chứa các phần tử có tagName được chỉ định
    3. getElementsByClassName(): giống 2
    4. getElementById()
    5. queySelector():trả về phần tử đầu tiên trong document phù hợp với selector được chỉ định có thể kết hợp với bộ chọn
    6. querySelectorAll(): trả vè danh sách
    7. setAttribute và getAttribute: chỉnh sửa và xem thuộc tính củ thẻ
    8. hasAttribute: ktra xem 1 phần tử có thuộc tính chỉ định không
    9. removeAttribute: loại bỏ thuộc tính khỏi ptu
    10. innerHTML
            Lấy hoặc đặt nội dung HTML bên trong phần tử (bao gồm cả các thẻ HTML con).
            Nếu gán giá trị mới → trình duyệt sẽ phân tích và render HTML đó.
    11.innerText
            Lấy hoặc đặt nội dung văn bản đã được render bên trong phần tử (bỏ qua thẻ HTML).
            Tôn trọng CSS (nếu một phần tử bị display: none thì text sẽ không được lấy).
    12.textContent
            Lấy hoặc đặt nội dung văn bản thuần (raw text) bên trong phần tử.
            Không quan tâm CSS (text bị ẩn vẫn lấy).
    13. window.getComputedStyle(): lấy giá trị của css sau khi tính toán
    14. classList: img
    15.ptu_cha.append(cuoi),prepend(dau): them 1 hoac nhieu phan tu con vao phan tu cha
        B1: create element
            Cú pháp: document.createElement("element")
        B2: setAttribute
        B3: them vào
    16. appendChild: giống append nhưng chỉ thêm đc node không thêm đc văn bản và có giá trị trả về
    17.  Event JS Event Object and keyboard events
        .value:lấy text trên ô nhập liệu
    18. change event: sự kiện xảy ra khi giá trị thay đổi và mất focus
    19. input event: trình dyệt kích hoạt khi người dùng thực hiện bất kì hành động nhập liệu nào trên 1 ptu html
    20. khi thẻ con và thẻ cha cùng lắng nghe sự kiện bất kì thì khi click vào thẻ con thì cũng bị lan sang thẻ cha
        để khắc phục dùng: even.stopPropagation() nếu tham số t3 của even là false(mặc định) thì từ trong ra ngoài là true thì ngược lại;
    21. stopImmediatePropagation()	Ngăn các event khác của cùng element được gọi tiếp
    22. e.clientX/Y: lấy tọa độ của chuột
    23. map: là phương thức tạo ra mảng mới từ 1 mảng ban đầu bằng cách áp dụng 1 hàm cho mỗi phần tử trong mảng giúp ta dễ dàng xử lý dữ liệu
*/
