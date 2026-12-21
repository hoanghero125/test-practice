// Giải thích đáp án môn CSDL, theo số câu. p = đầu câu hỏi (kiểm tra khớp), e = lời giải thích.
window.EXPLAIN_DATA = window.EXPLAIN_DATA || {};
window.EXPLAIN_DATA.csdl = {
 "1": {
  "p": "____ là một tập hợp dữ liệu nhất quán về",
  "e": "Đây là định nghĩa kinh điển của cơ sở dữ liệu: một tập dữ liệu có liên quan logic, mang ý nghĩa, phản ánh một phần thế giới thực và được xây dựng cho một mục đích cụ thể. Lược đồ chỉ là phần mô tả cấu trúc (tên quan hệ và thuộc tính). Thể hiện (instance) là tập dữ liệu cụ thể tại một thời điểm, không phải khái niệm tổng quát được định nghĩa ở đây."
 },
 "2": {
  "p": "Chọn phát biểu đúng nhất.",
  "e": "Cả ba phát biểu đều đúng nên chọn «Tất cả các phương án khác đều đúng». Theo giáo trình, cơ sở dữ liệu là một tập thông tin tồn tại trong thời gian dài, thường là tập dữ liệu được một DBMS quản lý. DBMS cũng là phần mềm tạo ra và duy trì cơ sở dữ liệu đó (định nghĩa lược đồ, lưu trữ, truy vấn, cập nhật)."
 },
 "3": {
  "p": "Mô hình nào sau đây chưa bao giờ được dù",
  "e": "Mọi mô hình được liệt kê đều đã từng được dùng làm mô hình dữ liệu nên chọn «Tất cả các phương án khác đều sai». Mô hình phân cấp, tức mô hình dựa trên cây, có ở các hệ như IMS. Mô hình dựa trên đồ thị là mô hình mạng (CODASYL), và về sau có thêm các CSDL đồ thị. Mô hình quan hệ là mô hình phổ biến nhất hiện nay."
 },
 "4": {
  "p": "____ là tên của một quan hệ cùng với các",
  "e": "Lược đồ quan hệ là tên quan hệ kèm danh sách thuộc tính, ví dụ Movies(title, year, length, genre). Thể hiện là tập bộ cụ thể của quan hệ tại một thời điểm. Cơ sở dữ liệu là toàn bộ tập dữ liệu gồm nhiều quan hệ, nên các khái niệm này không khớp với định nghĩa trong đề."
 },
 "5": {
  "p": "___ là một ký pháp dùng để mô tả cấu trú",
  "e": "Theo giáo trình, mô hình dữ liệu là ký pháp mô tả dữ liệu gồm ba phần: cấu trúc dữ liệu, các phép toán trên dữ liệu và các ràng buộc. Hệ quản trị cơ sở dữ liệu là phần mềm, không phải ký pháp. Phép toán hay thao tác dữ liệu chỉ là một thành phần của mô hình dữ liệu."
 },
 "6": {
  "p": "_____ là ngôn ngữ dùng để định nghĩa các",
  "e": "DDL (Data Definition Language) dùng để định nghĩa cấu trúc dữ liệu, gồm các lệnh CREATE, ALTER, DROP. DML (Data Manipulation Language) dùng để truy vấn và thay đổi dữ liệu (SELECT, INSERT, UPDATE, DELETE). DCL (Data Control Language) dùng để phân quyền (GRANT, REVOKE). Vì vậy câu trả lời là DDL."
 },
 "7": {
  "p": "Câu lệnh nào được dùng để xóa quan hệ có",
  "e": "DROP TABLE R; xóa hẳn quan hệ R, cả lược đồ lẫn dữ liệu. TRUNCATE TABLE R; chỉ xóa hết các bộ nhưng vẫn giữ lại bảng. REMOVE TABLE và DELETE TABLE không phải cú pháp SQL hợp lệ; lệnh DELETE FROM R chỉ xóa các hàng."
 },
 "8": {
  "p": "Một hàng trong bảng quan hệ còn được gọi",
  "e": "Trong mô hình quan hệ, mỗi hàng của bảng là một bộ (tuple), còn mỗi cột là một thuộc tính (attribute). «Trường» là cách gọi cột hoặc thuộc tính trong ngôn ngữ tệp hoặc bản ghi. Quan hệ là toàn bộ bảng."
 },
 "9": {
  "p": "Cho quan hệ R(A,B,C,D). Phụ thuộc nào sa",
  "e": "Phụ thuộc đa trị X->->Y là tầm thường nếu Y ⊆ X hoặc X ∪ Y là toàn bộ thuộc tính của quan hệ. Với A->->BCD ta có A ∪ BCD = ABCD, đúng bằng mọi thuộc tính của R, nên phụ thuộc này tầm thường.\nA->AB không tầm thường vì B không thuộc vế trái. A->BCD cũng không tầm thường. A->->AB tương đương A->->B, và A ∪ AB = AB ≠ ABCD nên cũng không tầm thường."
 },
 "10": {
  "p": "Cho quan hệ R(ABCD) với các phụ thuộc hà",
  "e": "A và C không xuất hiện ở vế phải của phụ thuộc hàm nào nên mọi khóa đều phải chứa cả A và C.\nTính bao đóng: {A,C}+ = AC → thêm B (do A->B) → thêm D (do B->D) = ABCD.\nVậy AC là khóa.\nAB, AD và BD đều thiếu C, nên bao đóng của chúng không thể chứa C và không phải khóa."
 },
 "11": {
  "p": "Giả sử R là quan hệ có các thuộc tính A1",
  "e": "Siêu khóa là mọi tập thuộc tính chứa một khóa. Vì khóa duy nhất là {A1, A2}, mỗi siêu khóa có dạng {A1, A2} cộng với một tập con bất kỳ của {A3, A4}. Có 2^2 = 4 khả năng: {A1,A2}, {A1,A2,A3}, {A1,A2,A4}, {A1,A2,A3,A4}."
 },
 "12": {
  "p": "Cho các phụ thuộc hàm sau\na,b -> c,d\na,c",
  "e": "Chiếu các phụ thuộc hàm lên R(e,f,g,h,i,j): efg->hi, fg->j, gh->i, egh->fj.\nTìm khóa: e và g không nằm ở vế phải nào nên thuộc mọi khóa. {e,f,g}+ = efg → hi → j = efghij. {e,g,h}+ = egh → fj → i = efghij. Các tập con nhỏ hơn như eg, fg = {f,g,j}, gh = {g,h,i} đều không là khóa. Vậy khóa là efg và egh, thuộc tính khóa là e, f, g, h; thuộc tính không khóa là i, j.\nfg->j có fg là tập con thực sự của khóa efg và j là thuộc tính không khóa, tức là một phụ thuộc bộ phận. Do đó R vi phạm 2NF và chỉ ở 1NF, kéo theo cũng không đạt 3NF hay BCNF."
 },
 "13": {
  "p": "Quan hệ R(ABCD) có các phụ thuộc hàm sau",
  "e": "C không xuất hiện trong phụ thuộc hàm nào nên phải có mặt trong mọi khóa.\n{A,C}+ = ACBD, {B,C}+ = BCAD, {C,D}+ = CDBA. Vậy các khóa là AC, BC, CD.\nThuộc tính khóa gồm A, B, C, D, tức mọi thuộc tính đều là thuộc tính khóa. Vế phải của mỗi phụ thuộc hàm vì thế đều là thuộc tính khóa, nên R ở 3NF (và do đó cũng ở 2NF).\nR không ở BCNF vì chẳng hạn trong A->B thì A không phải siêu khóa."
 },
 "14": {
  "p": "Cho R(A,B,C,D) với các phụ thuộc hàm sau",
  "e": "Kiểm tra BCNF: AB+ = ABD → (AD->C) ABCD. BC+ = BCA → (AB->D) ABCD. AD+ = ABCD. CD+ = CDB → (BC->A) ABCD. Mọi vế trái đều là siêu khóa nên R ở BCNF.\nKiểm tra dạng chính tắc (phủ tối thiểu): bỏ AD->B, từ AD vẫn suy ra C (AD->C), rồi từ CD suy ra B (CD->B). Như vậy AD->B dư thừa và tập phụ thuộc hàm không ở dạng chính tắc.\nKết luận: tập phụ thuộc hàm không chính tắc và R ở BCNF."
 },
 "15": {
  "p": "Sự khác nhau giữa 2NF và 3NF là gì?",
  "e": "2NF loại bỏ phụ thuộc hàm bộ phận, tức thuộc tính không khóa phụ thuộc vào một phần của khóa. 3NF loại bỏ thêm phụ thuộc hàm bắc cầu, tức thuộc tính không khóa phụ thuộc vào khóa thông qua một thuộc tính không khóa khác. Phát biểu đảo ngược hai khái niệm này là sai."
 },
 "16": {
  "p": "\"Phi chuẩn hóa\" là gì?",
  "e": "Phi chuẩn hóa là cố ý chấp nhận dư thừa dữ liệu trong bảng, chẳng hạn gộp các bảng đã tách hoặc lặp lại thông tin, để đổi lấy hiệu năng đọc. Nó không có nghĩa là cho phép cột trùng lặp, và cũng không liên quan đến số lượng cột của bảng như 3 hay 1024 cột."
 },
 "17": {
  "p": "Lợi ích của \"phi chuẩn hóa\" là gì?",
  "e": "Khi dữ liệu được gộp lại, truy vấn cần ít phép kết nối hơn nên đọc nhanh hơn, và đó là lợi ích chính của phi chuẩn hóa. Nói phi chuẩn hóa không có lợi ích gì là sai. Loại bỏ dư thừa và giúp cập nhật dễ hơn lại là mục tiêu của chuẩn hóa, trái ngược với phi chuẩn hóa."
 },
 "18": {
  "p": "Khóa của tập thực thể yếu E là .........",
  "e": "Tập thực thể yếu không tự xác định được thực thể của nó. Khóa của nó gồm các thuộc tính riêng của E (có thể không có thuộc tính nào) cộng với các thuộc tính khóa mượn từ các tập thực thể hỗ trợ, qua các mối liên kết hỗ trợ nhiều-một. Chỉ dùng thuộc tính của E, hoặc chỉ dùng thuộc tính của các tập thực thể hay mối liên kết hỗ trợ, đều chưa đủ."
 },
 "19": {
  "p": "Một lớp (class) trong UML tương tự như..",
  "e": "Trong UML, lớp (class) gồm tên, các thuộc tính và phương thức, mô tả một tập đối tượng cùng loại. Nó tương ứng với tập thực thể trong mô hình E/R. Thuộc tính E/R ứng với thuộc tính của lớp, còn mối liên kết E/R ứng với association trong UML."
 },
 "20": {
  "p": "_____ cung cấp phương tiện để phân tích ",
  "e": "Sơ đồ thực thể – liên kết (E/R) được dùng ở giai đoạn phân tích yêu cầu. Nó giúp thống nhất thuật ngữ nghiệp vụ (tên thực thể, thuộc tính), thể hiện các quy tắc nghiệp vụ qua bản số và ràng buộc, nhờ đó bảo đảm chất lượng dữ liệu. Thiết kế lược đồ quan hệ là bước sau, mang tính cài đặt, không phải công cụ phân tích nghiệp vụ. Vì vậy không chọn các phương án «tất cả đều đúng/sai»."
 },
 "21": {
  "p": "Lớp liên kết (association class) trong U",
  "e": "Lớp liên kết (association class) gắn thuộc tính vào chính mối liên kết giữa hai lớp. Điều này tương đương với các thuộc tính đặt trên một mối liên kết trong mô hình E/R, ví dụ thuộc tính salary trên mối liên kết Contracts. Nó không tương ứng với thuộc tính của thực thể hay với tập thực thể."
 },
 "22": {
  "p": "Trong UML, sự khác nhau giữa quan hệ kết",
  "e": "Hợp thành (composition, hình thoi đặc) là quan hệ sở hữu mạnh: thành phần không tồn tại độc lập, nên khi đối tượng sở hữu bị hủy thì các thành phần cũng bị hủy theo. Kết tập (aggregation, hình thoi rỗng) là quan hệ sở hữu yếu, thành phần có thể tồn tại độc lập. Phát biểu đảo ngược hai quan hệ hoặc cho rằng chúng giống nhau đều sai."
 },
 "23": {
  "p": "Toán tử nào sau đây KHÔNG phải là toán t",
  "e": "Năm toán tử tổng hợp chuẩn là SUM, AVG, MIN, MAX, COUNT. GROUP (hay GROUP BY) là mệnh đề nhóm các bộ, không phải hàm tổng hợp. SUM, COUNT, AVG đều là toán tử tổng hợp chuẩn."
 },
 "24": {
  "p": "Xét luật sau, luật này đúng với các quan",
  "e": "Luật này không còn đúng với túi. Phản ví dụ: T = {t}, R = {t}, S = {t}.\nVế trái: R ∪ S = {t, t} (hợp túi cộng số lần xuất hiện), rồi T ∩ {t, t} = {t} (giao túi lấy min(1,2) = 1).\nVế phải: (T ∩ R) ∪ (T ∩ S) = {t} ∪ {t} = {t, t}.\nHai vế khác nhau (t xuất hiện 1 lần và 2 lần), nên luật phân phối này sai với túi."
 },
 "25": {
  "p": "Chọn phát biểu đúng:",
  "e": "Hàm tổng hợp như SUM, AVG, COUNT, MIN, MAX nhận một tập (hoặc túi) giá trị của một cột và trả về một giá trị vô hướng duy nhất. Hàm tác động lên một giá trị đơn là hàm vô hướng như UPPER hay ABS. Hàm tổng hợp cũng không trả về một quan hệ hay một hàng."
 },
 "26": {
  "p": "Giả sử quan hệ S(B,C,D) có các bộ:\nB C D",
  "e": "Các giá trị D là 6, 8, 5, 9, 10, 9. Điều kiện D < 8 AND D > 5 chỉ giữ lại bộ (a, 4, 6), vì 8 không nhỏ hơn 8 và 5 không lớn hơn 5.\nSUM(D) = 6, nên kết quả là một hàng duy nhất có giá trị 6."
 },
 "27": {
  "p": "Giả sử quan hệ S(B,C,D) có các bộ:\nB C D",
  "e": "Nhóm theo D:\nD=6: C=4 → 4\nD=8: C=6 → 6\nD=5: C=5 → 5\nD=9: hai bộ (e,9,9) và (c,7,9) → 9 + 7 = 16\nD=10: C=10 → 10\nVì vậy hàng (9, 16) xuất hiện trong kết quả. Các giá trị 12, 14, 18 không khớp."
 },
 "28": {
  "p": "Cột A của một quan hệ có danh sách giá t",
  "e": "Hàm tổng hợp bỏ qua NULL, và DISTINCT loại các giá trị trùng trước khi tính. Các giá trị còn lại là {10, 20, 30}, nên AVG = (10 + 20 + 30) / 3 = 20.\nNếu không có DISTINCT thì AVG = 70/4 = 17 (chia nguyên với kiểu INT). Kết quả cũng không phải NULL vì vẫn còn giá trị khác NULL."
 },
 "29": {
  "p": "Hiểu phát biểu sau như thế nào:\n\"Tất cả ",
  "e": "Tất định nghĩa là với cùng một tập giá trị đầu vào cụ thể, hàm luôn cho cùng một kết quả, ví dụ SUM({1,2,3}) luôn bằng 6. Nói rằng hàm trả về giá trị khác nhau mỗi lần là định nghĩa của hàm không tất định (như NEWID, GETDATE). Nói rằng hàm cho cùng một giá trị với bất kỳ đầu vào nào là hiểu sai, vì như vậy hàm sẽ là hằng số."
 },
 "30": {
  "p": "Khi áp dụng các phép toán tập hợp (UNION",
  "e": "Cả hai điều kiện đều cần nên chọn «Tất cả các phương án khác đều đúng». Theo giáo trình, R và S phải có lược đồ cùng tập thuộc tính với cùng kiểu (miền giá trị). Đồng thời, trước khi lấy hợp, giao hay trừ, các cột phải được sắp cùng thứ tự để các bộ tương ứng được so khớp đúng."
 },
 "31": {
  "p": "Cần bao nhiêu điều kiện JOIN để kết hợp ",
  "e": "Mỗi điều kiện kết nối nối thêm một bảng vào kết quả đã có. Muốn kết hợp n bảng thì cần tối thiểu n − 1 điều kiện kết nối. Với 5 bảng, số điều kiện là 5 − 1 = 4."
 },
 "32": {
  "p": "Giả sử quan hệ R(A,B) có các bộ:\nA B\n---",
  "e": "Kết nối ngoài phải giữ mọi bộ của S. Bộ nào của S không khớp sẽ được bù NULL ở phía R. Các bộ của R chỉ xuất hiện khi khớp với S.\nCác giá trị B của S là x, z, z, z. Bộ (10, x) khớp với (x, 40, 60), và (50, z) khớp với ba bộ z.\n(30, y) và (70, t) không khớp với bộ nào của S nên không xuất hiện; kết nối ngoài phải không giữ lại các bộ treo của R. Vì vậy hai đáp án là (30, y) và (70, t)."
 },
 "33": {
  "p": "Với các giá trị nào của x, y và z (kể cả",
  "e": "Biểu thức OR chỉ FALSE khi cả hai vế đều FALSE: x <= 4 phải FALSE và NOT(y >= 2 AND z = 10) phải FALSE, tức y >= 2 AND z = 10 phải TRUE.\nVới x = 5, y = 3, z = 10: FALSE OR NOT(TRUE) = FALSE, thỏa mãn.\nVới x = 3: x <= 4 là TRUE nên cả biểu thức TRUE.\nVới x = NULL (y = 2 hoặc 3, z = 10): UNKNOWN OR FALSE = UNKNOWN, không phải FALSE."
 },
 "34": {
  "p": "Toán tử nào kiểm tra một cột không có dữ",
  "e": "SQL kiểm tra thiếu dữ liệu bằng toán tử IS NULL (hoặc IS NOT NULL); phép so sánh = NULL luôn cho UNKNOWN. IS BLANK và IS ZERO không tồn tại trong SQL. ISNULL(expr, value) của SQL Server là hàm thay thế NULL bằng một giá trị khác, không phải toán tử kiểm tra."
 },
 "35": {
  "p": "NULL có nghĩa là gì?",
  "e": "NULL biểu thị giá trị không xác định hoặc không tồn tại (unknown/missing). Nó khác chuỗi rỗng '', khác ký tự khoảng trắng ' ' và khác số 0, vì đó đều là những giá trị cụ thể, đã biết. So sánh với NULL cho kết quả UNKNOWN trong logic 3 giá trị."
 },
 "36": {
  "p": "Giá trị của truy vấn:\nSELECT 'Nancy' + N",
  "e": "Trong SQL Server, với thiết lập mặc định CONCAT_NULL_YIELDS_NULL ON, nối chuỗi bằng toán tử + với NULL cho kết quả NULL. Vì 'Nancy' + NULL đã là NULL, cả biểu thức trả về NULL. Nếu muốn bỏ qua NULL thì phải dùng CONCAT() hoặc ISNULL()."
 },
 "37": {
  "p": "Từ khóa SQL nào được dùng để sắp xếp tập",
  "e": "SQL dùng mệnh đề ORDER BY, kèm ASC hoặc DESC, để sắp xếp tập kết quả. SORT BY, ORDER và SORT không phải cú pháp sắp xếp của SQL chuẩn."
 },
 "38": {
  "p": "Ba thuộc tính của một khóa (lock) trong ",
  "e": "Ba đặc tính của khóa (lock) là độ mịn (granularity), tức kích thước đơn vị bị khóa như hàng, trang hay bảng; chế độ (mode), tức loại khóa như shared hay exclusive; và thời hạn (duration), tức khoảng thời gian khóa được giữ. Mệnh đề (b) chắc chắn sai vì «loại của khóa» là chế độ chứ không phải độ mịn. Tổ hợp duy nhất không chứa (b) là (a), (c) và (d), nên đó là đáp án.\nLưu ý: mô tả trong (d) (thời gian chờ khóa được giải phóng) thực chất gần với thời gian chờ khóa (lock timeout) hơn; về bản chất, thời hạn của khóa là khoảng thời gian khóa được giữ."
 },
 "39": {
  "p": "Theo định nghĩa, một giao dịch cơ sở dữ ",
  "e": "Tính bền vững (Durability) nghĩa là khi giao dịch đã commit thì thay đổi được lưu vĩnh viễn, kể cả khi hệ thống gặp sự cố sau đó. Nguyên tắc «tất cả hoặc không có gì» là tính nguyên tố (Atomicity). Không vi phạm ràng buộc toàn vẹn là tính nhất quán (Consistency). Vì vậy không chọn «Tất cả các phương án khác đều đúng»."
 },
 "40": {
  "p": "Sự khác nhau giữa mệnh đề WHERE và HAVIN",
  "e": "WHERE lọc từng hàng trước khi nhóm, còn HAVING lọc các nhóm sau GROUP BY và có thể dùng hàm tổng hợp, ví dụ HAVING COUNT(*) > 2. Phát biểu đảo thứ tự, cho rằng HAVING áp dụng trước WHERE, là sai. Hai mệnh đề cũng không giống hệt nhau."
 },
 "41": {
  "p": "Chọn phát biểu đúng.",
  "e": "Cả ba phát biểu đều đúng (theo SQL Server) nên chọn «Tất cả các phương án khác đều đúng». Trigger gắn với bảng nên khi drop bảng thì trigger cũng bị xóa; ngoài ra có thể xóa riêng bằng DROP TRIGGER <trigger_name>. Muốn sửa định nghĩa trigger thì dùng ALTER TRIGGER."
 },
 "42": {
  "p": "Giả sử R và S là 2 quan hệ. R là bảng ch",
  "e": "ON DELETE CASCADE cho phép xóa một hàng của bảng cha R ngay cả khi hàng đó có hàng con trong S. Khi đó các hàng con tham chiếu tới nó cũng tự động bị xóa theo. Việc báo lỗi khi còn hàng con là hành vi của chính sách mặc định (NO ACTION hay RESTRICT), không phải CASCADE."
 },
 "43": {
  "p": "Để tạo ràng buộc DEFAULT cho cột \"City\" ",
  "e": "Cú pháp ALTER TABLE ... ALTER COLUMN ... SET DEFAULT ... là cú pháp chuẩn để đặt giá trị mặc định cho một cột đã có (dùng được trong MySQL, PostgreSQL, MS Access). EDIT COLUMN và UPDATE COLUMN không tồn tại. MODIFY COLUMN dùng để định nghĩa lại toàn bộ cột, không đi với SET DEFAULT. Riêng SQL Server dùng ADD CONSTRAINT ... DEFAULT 'SANDNES' FOR City."
 },
 "44": {
  "p": "Ba loại ràng buộc toàn vẹn cơ bản của cơ",
  "e": "Ba loại toàn vẹn cơ bản là toàn vẹn thực thể (khóa chính duy nhất và không NULL), toàn vẹn miền (giá trị thuộc đúng miền hoặc kiểu) và toàn vẹn tham chiếu (khóa ngoại phải tham chiếu tới giá trị tồn tại). Vì vậy (a), (b) và (c) là đúng. «Toàn vẹn khóa chính» thực chất nằm trong toàn vẹn thực thể nên không được tính là loại riêng."
 },
 "45": {
  "p": "_____ khẳng định rằng một giá trị xuất h",
  "e": "Ràng buộc khóa ngoại (toàn vẹn tham chiếu) yêu cầu giá trị ở cột khóa ngoại của một quan hệ phải xuất hiện trong khóa chính (hoặc cột UNIQUE) của quan hệ được tham chiếu. Ràng buộc khóa chính, khóa duy nhất và khóa ứng viên chỉ bảo đảm tính duy nhất trong chính một quan hệ."
 },
 "46": {
  "p": "Sự khác nhau giữa PRIMARY KEY và UNIQUE ",
  "e": "Mỗi bảng chỉ có một PRIMARY KEY nhưng có thể có nhiều ràng buộc UNIQUE. Hai loại này còn khác nhau ở chỗ PRIMARY KEY không cho phép NULL, còn UNIQUE thường cho phép NULL. Nói chúng giống nhau, hoặc nói bảng có nhiều PRIMARY KEY và chỉ một UNIQUE, đều sai."
 },
 "47": {
  "p": "_____ là một cấu trúc dữ liệu giúp tìm k",
  "e": "Theo giáo trình, chỉ mục là cấu trúc dữ liệu giúp tìm nhanh các bộ có giá trị cố định ở một (hoặc vài) thuộc tính, thay vì quét toàn bộ quan hệ. Trigger là hành động tự động khi có sự kiện. Thủ tục lưu trữ là đoạn mã lưu trong DBMS. Khung nhìn là quan hệ ảo định nghĩa bằng truy vấn."
 },
 "48": {
  "p": "Chọn câu trả lời đúng nhất",
  "e": "Cả ba phát biểu đều đúng theo giáo trình nên chọn «Tất cả các phương án khác đều đúng». Chỉ mục giúp tăng tốc truy cập bộ khi biết giá trị thuộc tính. Khóa chỉ mục có thể là bất kỳ thuộc tính hay tập thuộc tính nào, không nhất thiết là khóa của quan hệ. Có thể hình dung chỉ mục như cây tìm kiếm nhị phân gồm các cặp (khóa, vị trí), mỗi khóa a gắn với tập vị trí của các bộ có giá trị a."
 },
 "49": {
  "p": "___ cho phép ứng dụng cơ sở dữ liệu tìm ",
  "e": "Chỉ mục cho phép DBMS định vị trực tiếp các hàng thỏa điều kiện mà không phải quét toàn bộ bảng (full table scan). Khung nhìn, trigger hay thủ tục lưu trữ không có tác dụng tăng tốc tìm kiếm theo cách này."
 },
 "50": {
  "p": "Nhược điểm của chỉ mục là gì?\n(a) Chỉ mụ",
  "e": "Chỉ mục tốn thêm dung lượng lưu trữ, và mỗi lần INSERT, UPDATE, DELETE thì DBMS phải cập nhật cả chỉ mục nên các lệnh này chậm hơn. Vì vậy (a) và (b) là đúng. (c) sai vì chỉ mục rõ ràng có nhược điểm. (d) sai vì chỉ mục nhìn chung giúp SELECT nhanh hơn chứ không chậm hơn."
 },
 "51": {
  "p": "____ được thiết kế tốt có thể giảm thao ",
  "e": "Chỉ mục được thiết kế tốt cho phép đọc đúng các khối đĩa chứa dữ liệu cần thiết thay vì quét toàn bảng. Nhờ đó giảm I/O đĩa, giảm tiêu thụ CPU và bộ nhớ, và cải thiện hiệu năng truy vấn. Trigger, khung nhìn và thủ tục lưu trữ không có vai trò trực tiếp này."
 },
 "52": {
  "p": "Phát biểu nào sau đây đúng nhất?",
  "e": "Cả ba lợi ích đều đúng nên chọn «Tất cả các phương án khác đều đúng». Thủ tục lưu trữ giảm lưu lượng mạng vì client chỉ gửi lời gọi thủ tục thay vì nhiều câu lệnh SQL. Nó tăng bảo mật vì có thể cấp quyền EXECUTE mà không cấp quyền trực tiếp lên bảng. Nó cải thiện hiệu năng nhờ kế hoạch thực thi được biên dịch và lưu đệm để tái sử dụng."
 },
 "53": {
  "p": "Lợi ích của thủ tục lưu trữ là:\n(a) Tăng",
  "e": "Thủ tục lưu trữ giúp tăng bảo mật vì người dùng chỉ được gọi thủ tục mà không truy cập trực tiếp bảng, và có thể tái sử dụng nhiều lần từ nhiều ứng dụng. Vì vậy (a) và (c) là đúng. (b) sai vì thủ tục lưu trữ không nhằm tiết kiệm không gian lưu trữ. (d) sai vì thủ tục không lưu một phần dữ liệu; đó là việc của bộ đệm hoặc khung nhìn vật chất hóa."
 },
 "54": {
  "p": "Chọn câu lệnh đúng để khai báo MovieStar",
  "e": "Trong SQL hướng đối tượng (quan hệ – đối tượng), một bảng mà mỗi bộ có kiểu do người dùng định nghĩa được khai báo bằng CREATE TABLE <tên> OF <kiểu>. Ví dụ: CREATE TABLE MovieStar OF StarType ( ... ); trong cặp ngoặc có thể thêm ràng buộc như PRIMARY KEY (name). Khai báo name StarType chỉ tạo một cột có kiểu StarType, chứ không làm các bộ của bảng mang kiểu StarType."
 },
 "55": {
  "p": "Bảng ____ là bảng được nhúng bên trong m",
  "e": "Bảng lồng (nested table) là bảng được dùng làm giá trị của một thuộc tính trong một bảng khác, tức được nhúng bên trong bảng đó. Đây là đặc trưng của mô hình quan hệ – đối tượng. Bảng cha và bảng con nói về quan hệ tham chiếu khóa ngoại giữa hai bảng riêng biệt, không phải bảng nhúng. «Bảng nguyên thủy» không phải khái niệm chuẩn."
 },
 "56": {
  "p": "Cơ sở dữ liệu theo mô hình dữ liệu _____",
  "e": "Theo giáo trình, một cơ sở dữ liệu theo mô hình dữ liệu bán cấu trúc là một tập các nút, mỗi nút là nút lá (chứa dữ liệu nguyên tố) hoặc nút trong (có cung có nhãn tới nút khác), như với XML. Mô hình quan hệ dùng bảng. Mô hình mạng dùng bản ghi và liên kết. Mô hình quan hệ – đối tượng mở rộng bảng với kiểu đối tượng."
 },
 "57": {
  "p": "Chọn tài liệu XML được định dạng đúng (w",
  "e": "Tài liệu XML định dạng đúng (well-formed) phải có đúng một phần tử gốc, mọi thẻ mở có thẻ đóng tương ứng và các thẻ lồng nhau đúng thứ tự. Tài liệu đóng </Year> trước </Movie> rồi đóng </MovieData> thỏa mãn cả ba điều kiện. Tài liệu kết thúc bằng </Movies> sai vì thẻ đóng không khớp với thẻ gốc <MovieData>; tài liệu có </Movie></Year> sai vì <Year> mở bên trong <Movie> nhưng lại đóng sau <Movie> (lồng chéo). Vì vậy \"Tất cả các phương án khác đều đúng\" cũng sai."
 },
 "58": {
  "p": "_____ xác định ký tự nào \"nhỏ hơn\" ký tự",
  "e": "Đối chiếu (collation) là tập quy tắc so sánh và sắp xếp ký tự, quyết định ký tự nào \"nhỏ hơn\" ký tự nào (ví dụ có phân biệt hoa/thường, dấu hay không), từ đó ảnh hưởng đến ORDER BY và các phép so sánh chuỗi. Tập ký tự (character set) chỉ xác định những ký tự nào được dùng và cách mã hóa chúng; miền giá trị là tập giá trị hợp lệ của một thuộc tính; thủ tục lưu trữ là chương trình lưu trong cơ sở dữ liệu, không liên quan đến thứ tự ký tự."
 },
 "59": {
  "p": "____ là một công cụ mạnh để tạo và quản ",
  "e": "Hệ quản trị cơ sở dữ liệu (DBMS) là phần mềm giúp tạo và quản lý lượng lớn dữ liệu một cách hiệu quả, đồng thời cho phép dữ liệu tồn tại lâu dài (persistent) và an toàn (phục hồi sau sự cố, điều khiển truy cập đồng thời). Cơ sở dữ liệu chỉ là tập dữ liệu được quản lý, bản thân nó không phải là công cụ; Excel là bảng tính, không được thiết kế cho dữ liệu rất lớn và truy cập đồng thời an toàn."
 },
 "60": {
  "p": "Mô hình dữ liệu phân cấp là gì?",
  "e": "Trong mô hình phân cấp, dữ liệu được tổ chức thành cây: mỗi bản ghi con có đúng một bản ghi cha, biểu diễn tự nhiên các mối liên kết một–nhiều. Cấu trúc dạng bảng là đặc trưng của mô hình quan hệ; cấu trúc đồ thị (một bản ghi có thể có nhiều cha) là đặc trưng của mô hình mạng."
 },
 "61": {
  "p": "Trong mô hình dữ liệu _____, dữ liệu và ",
  "e": "Mô hình quan hệ biểu diễn cả dữ liệu lẫn mối liên kết giữa chúng dưới dạng các bảng (quan hệ); mối liên kết được thể hiện qua giá trị thuộc tính chung như khóa ngoại. Mô hình mạng dùng đồ thị bản ghi và con trỏ; mô hình dựa trên cây (phân cấp) dùng cấu trúc cây; mô hình hướng đối tượng dùng lớp và đối tượng; tệp phẳng chỉ là một bảng đơn lẻ, không biểu diễn được mối liên kết giữa các bảng."
 },
 "62": {
  "p": "Tại sao phép giao không được gọi là phép",
  "e": "Phép giao là phép toán dẫn xuất vì có thể viết qua phép trừ: R ∩ S = R − (R − S) (hoặc dùng cả hợp và trừ: (R ∪ S) − ((R − S) ∪ (S − R))). Phép chọn và phép chiếu chỉ tác động lên một quan hệ nên không thể tạo ra giao của hai quan hệ. Với phép tích, phải dùng đồng thời cả phép chọn (so sánh bằng trên mọi thuộc tính) và phép chiếu mới thu được R ∩ S, nên chỉ \"tích và chiếu\" hay chỉ \"chọn và tích\" đều chưa đủ."
 },
 "63": {
  "p": "Trong SQL, lệnh/câu lệnh cho phép thêm m",
  "e": "Thêm thuộc tính vào lược đồ là thay đổi cấu trúc bảng, dùng lệnh ALTER, ví dụ: ALTER TABLE MovieStar ADD phone CHAR(16). INSERT thêm bộ (dòng) mới vào quan hệ, UPDATE sửa giá trị của các bộ đã có; cả hai chỉ thao tác trên dữ liệu chứ không đổi lược đồ."
 },
 "64": {
  "p": "Để cập nhật lược đồ của một quan hệ, có ",
  "e": "ALTER TABLE dùng để sửa lược đồ của một quan hệ: thêm thuộc tính (ADD), xóa thuộc tính (DROP), thêm/bỏ ràng buộc. SELECT dùng để truy vấn, INSERT thêm bộ, UPDATE sửa giá trị dữ liệu; các lệnh này không thay đổi lược đồ."
 },
 "65": {
  "p": "Các lệnh thay đổi lược đồ được gọi là cá",
  "e": "Các lệnh định nghĩa hoặc thay đổi lược đồ (CREATE, ALTER, DROP) thuộc ngôn ngữ định nghĩa dữ liệu (DDL). DML (SELECT, INSERT, UPDATE, DELETE) thao tác trên dữ liệu bên trong các bảng; DCL (GRANT, REVOKE) điều khiển quyền truy cập."
 },
 "66": {
  "p": "Lệnh nào sau đây KHÔNG phải là lệnh DML?",
  "e": "ALTER TABLE thay đổi lược đồ nên là lệnh DDL, không phải DML. DELETE, INSERT, UPDATE đều thao tác trên các bộ của quan hệ (xóa, thêm, sửa dữ liệu) nên là lệnh DML."
 },
 "67": {
  "p": "Phụ thuộc hàm là gì?",
  "e": "Phụ thuộc hàm A->B nghĩa là: hai bộ bất kỳ có cùng giá trị A thì phải có cùng giá trị B, tức A xác định duy nhất B. Chiều ngược lại (B xác định A) là phụ thuộc hàm B->A, một ràng buộc khác hẳn và không suy ra được từ A->B."
 },
 "68": {
  "p": "Thuộc tính khóa trong một quan hệ là gì?",
  "e": "Thuộc tính khóa (thuộc tính nguyên tố) là thuộc tính nằm trong ít nhất một khóa (khóa ứng viên, tức siêu khóa tối thiểu). Định nghĩa theo siêu khóa là vô nghĩa vì toàn bộ tập thuộc tính của quan hệ luôn là một siêu khóa, khi đó mọi thuộc tính đều thành \"thuộc tính khóa\"."
 },
 "69": {
  "p": "Quan hệ nào sau đây ở dạng chuẩn Boyce-C",
  "e": "R ở BCNF khi vế trái mọi phụ thuộc hàm không tầm thường đều là siêu khóa.\nTập BD->C, AB->D, AC->B, BD->A: BD+ = ABCD, AB+ = ABD -> ABCD, AC+ = ABC -> ABCD. Mọi vế trái (BD, AB, AC) đều là siêu khóa nên R ở BCNF.\nTập BC->A, AD->C, CD->B, BD->C: BC+ = ABC, thiếu D, nên BC->A vi phạm.\nTập A->C, B->A, A->D, AD->C: A+ = ACD, thiếu B, nên A->C vi phạm.\nTập A->D, C->A, D->B, AC->B: A+ = ABD, thiếu C, nên A->D vi phạm."
 },
 "70": {
  "p": "Khái niệm 3NF liên quan đến (chỉ chọn 1 ",
  "e": "3NF được xây dựng trên chuỗi khái niệm: tính nguyên tố của giá trị (điều kiện 1NF), phụ thuộc đầy đủ vào khóa (điều kiện 2NF), không có phụ thuộc bắc cầu của thuộc tính không khóa vào khóa (điều kiện 3NF), và khái niệm siêu khóa (định nghĩa 3NF: với X->A không tầm thường, X là siêu khóa hoặc A là thuộc tính khóa). Cả bốn khái niệm đều liên quan nên \"Tất cả các phương án khác đều đúng\"."
 },
 "71": {
  "p": "Quan hệ R(ABCD) có các phụ thuộc hàm sau",
  "e": "Tính khóa: A không nằm ở vế phải nào nên mọi khóa đều chứa A. A+ = A; AC+ = ACDB, AD+ = ADC -> ADCB. Vậy các khóa là AC và AD; thuộc tính khóa: A, C, D; thuộc tính không khóa: B.\nKiểm tra 3NF: ACD->B, AC->D, AC->B có vế trái là siêu khóa; D->C có D không phải siêu khóa nhưng C là thuộc tính khóa nên vẫn thỏa 3NF. Vậy R ở 3NF (nhưng không ở BCNF vì D->C). Do đó các nhận định \"chỉ 2NF\", \"chỉ 1NF\" sai."
 },
 "72": {
  "p": "Cho R(A,B,C,D) với các phụ thuộc hàm sau",
  "e": "A và D không xuất hiện ở vế phải nào nên phải có trong mọi khóa; AD+ = AD -> C (AD->C) -> B (AC->B) = ABCD, nên khóa duy nhất là AD. Thuộc tính khóa: A, D; không khóa: B, C.\n2NF: A+ = A, D+ = D nên không có thuộc tính không khóa nào phụ thuộc bộ phận vào khóa, R thỏa 2NF.\n3NF: AB->C có AB không phải siêu khóa và C không phải thuộc tính khóa (C phụ thuộc bắc cầu vào khóa qua AB), nên vi phạm 3NF, kéo theo không ở BCNF. Vậy R ở 2NF."
 },
 "73": {
  "p": "Phát biểu nào sau đây đúng?",
  "e": "Thuật toán tổng hợp 3NF (dựa trên phủ tối thiểu, thêm một lược đồ chứa khóa nếu cần) luôn cho phép tách kết nối không mất thông tin và bảo toàn phụ thuộc thành các lược đồ 3NF, với mọi lược đồ. Ngược lại, 3NF không kéo theo BCNF: ví dụ R(A,B,C) với AB->C, C->B ở 3NF (B là thuộc tính khóa) nhưng vi phạm BCNF; 2NF còn yếu hơn 3NF nên càng không kéo theo BCNF."
 },
 "74": {
  "p": "Phát biểu nào sau đây đúng?",
  "e": "Cả ba nhận định đều đúng theo giáo trình. BCNF đòi hỏi vế trái của mọi phụ thuộc hàm không tầm thường là siêu khóa; đây chính là điều kiện bảo đảm không còn các dị thường (dư thừa, cập nhật, xóa) do phụ thuộc hàm gây ra. Mọi quan hệ hai thuộc tính đều ở BCNF: phụ thuộc không tầm thường chỉ có thể là A->B hoặc B->A, và khi đó vế trái là khóa. Vì vậy \"Tất cả các phương án khác đều đúng\"."
 },
 "75": {
  "p": "Làm thế nào để loại bỏ các dị thường khi",
  "e": "Dị thường (dư thừa, cập nhật, xóa) xuất hiện khi một quan hệ gộp quá nhiều thông tin; cách khắc phục là tách quan hệ thành các quan hệ nhỏ hơn (ví dụ tách theo BCNF/3NF). Kết nối hay hợp các quan hệ lại làm gộp thông tin, chính là nguồn gốc gây dư thừa và dị thường."
 },
 "76": {
  "p": "Mục tiêu của phép tách khi thiết kế cơ s",
  "e": "Mục tiêu của phép tách là thay một quan hệ có dị thường bằng nhiều quan hệ không có dị thường, đồng thời vẫn khôi phục được dữ liệu gốc (kết nối không mất thông tin) và nên bảo toàn phụ thuộc. Phép tách không nhằm tăng tốc hay bảo mật; thậm chí truy vấn có thể chậm hơn vì phải kết nối lại các bảng."
 },
 "77": {
  "p": "Xét phát biểu sau:\n\"Các tập thực thể và ",
  "e": "Nguyên tắc trung thực (faithfulness) yêu cầu tập thực thể, thuộc tính và mối liên kết phản ánh đúng thực tế được mô hình hóa. Nguyên tắc tránh dư thừa nói về việc không lưu một thông tin nhiều lần; nguyên tắc đơn giản là không thêm phần tử không cần thiết; nguyên tắc hạn chế tập thực thể yếu là chỉ dùng tập thực thể yếu khi thật sự cần."
 },
 "78": {
  "p": "Xét các phát biểu sau:\n(a) Cần chọn đúng",
  "e": "(a) đúng: cần chọn đúng loại phần tử (tập thực thể, thuộc tính hay mối liên kết). (b) đúng: tập thực thể chỉ có khóa, không có thông tin nào khác thì thường nên chuyển thành thuộc tính cho đơn giản. (c) sai: nguyên tắc là hạn chế dùng tập thực thể yếu, chỉ dùng khi cần thiết. (d) sai: thiết kế phải tránh dư thừa chứ không phải tạo ra dư thừa. Vậy chỉ (a) và (b) đúng."
 },
 "79": {
  "p": "Sơ đồ E/R sử dụng ba loại phần tử chính:",
  "e": "Sơ đồ E/R có ba loại phần tử chính: tập thực thể (hình chữ nhật), thuộc tính (hình oval) và mối liên kết (hình thoi). Ràng buộc (khóa, tham chiếu, bội số…) chỉ là thông tin bổ sung được thể hiện trên các phần tử này (gạch chân, mũi tên), không phải loại phần tử cơ bản."
 },
 "80": {
  "p": "Mối quan hệ hai ngôi giữa các lớp trong ",
  "e": "Trong UML, mối quan hệ hai ngôi giữa các lớp gọi là liên kết (association), vẽ bằng đường nối giữa hai lớp kèm ràng buộc bội số. Kết tập và hợp thành chỉ là các dạng đặc biệt của liên kết (quan hệ bộ phận – tổng thể, ký hiệu hình thoi rỗng/đặc); \"quan hệ\" là thuật ngữ của mô hình quan hệ, không phải tên gọi trong UML."
 },
 "81": {
  "p": "Xét quy tắc Datalog H(x,y) <- S(x, y) AN",
  "e": "H chứa các bộ (x, y) của S thỏa đồng thời x > 2 và y < 6.\n(2, 3): x = 2 không lớn hơn 2, loại.\n(3, 5): 3 > 2 và 5 < 6, nhận.\n(4, 6): y = 6 không nhỏ hơn 6, loại.\nVậy H chỉ có một bộ (3, 5)."
 },
 "82": {
  "p": "Giả sử bộ t xuất hiện lần lượt x, y và z",
  "e": "Với túi: giao lấy min số lần xuất hiện, hợp cộng số lần. Do đó Y intersect Z chứa t min(y,z) lần và w = x + min(y,z).\nVì min(y,z) <= y nên w <= x+y luôn đúng.\nCác bất đẳng thức khác có phản ví dụ: x = 5, y = z = 0 cho w = 5 > y+z = 0; x = y = 0, z = 3 cho w = 0 < z; x = y = z = 1 cho w = 2 > max(x,y) = 1."
 },
 "83": {
  "p": "Giả sử quan hệ S(B,C,D) có các bộ:\nB C D",
  "e": "Nhóm theo B, nhóm c gồm các bộ (c,6,8), (c,5,5), (c,7,9), nên SUM(C) = 6 + 5 + 7 = 18 và kết quả có bộ (c,18). Các giá trị 11, 12, 13 chỉ là tổng của một phần nhóm (ví dụ 6+5 = 11, 6+7 = 13, 5+7 = 12). Kết quả đầy đủ: (a,4), (c,18), (e,9), (F,10)."
 },
 "84": {
  "p": "Cho quan hệ Employee(SSN, FNAME, LNAME, ",
  "e": "Muốn đếm theo từng phòng ban phải nhóm theo DepartmentNo: SELECT DepartmentNo, COUNT(*) FROM Employee GROUP BY DepartmentNo cho mỗi phòng một dòng kèm số nhân viên. SELECT COUNT(*) FROM Employee chỉ đếm tổng số nhân viên của cả bảng. SELECT DepartmentNo, COUNT(*) không có GROUP BY là sai cú pháp trong SQL chuẩn, vì DepartmentNo không nằm trong hàm tổng hợp cũng không nằm trong GROUP BY."
 },
 "85": {
  "p": "Giả sử quan hệ S(B,C,D) có các bộ:\nB C D",
  "e": "Điều kiện 5 < D < 9 chỉ giữ các bộ có D = 6 hoặc D = 8: (a,4,6) và (c,6,8). Các bộ có D = 5, 9, 10, 9 bị loại.\nSUM(C) = 4 + 6 = 10, SUM(D) = 6 + 8 = 14.\nKết quả là một dòng (10,14)."
 },
 "86": {
  "p": "Cho hai quan hệ R(A,B), S(C,D) với giá t",
  "e": "RIGHT OUTER JOIN giữ mọi bộ của S; bộ nào của S không khớp R.A = S.C thì phần của R là NULL.\n(0,1): không có A = 0, cho (null, null, 0, 1).\n(1,0): khớp (1,4), cho (1, 4, 1, 0).\n(2,1): khớp (2,5), cho (2, 5, 2, 1).\n(5,8): không có A = 5, cho (null, null, 5, 8).\nCác bộ treo của R như (8,6), (4,7) không được giữ trong kết nối ngoài phải, nên (8, 6, null, null) và (4, 7, null, null) không xuất hiện."
 },
 "87": {
  "p": "Cho hai quan hệ R(A,B), S(C,D) với giá t",
  "e": "LEFT OUTER JOIN giữ mọi bộ của R. Bộ (4,7) có A = 4 nhưng S không có bộ nào với C = 4, nên nó được bổ sung NULL: (4, 7, null, null). Các dòng (4, 7, 0, 1), (4, 7, 1, 0), (4, 7, 2, 1) đòi hỏi C = 0, 1, 2 bằng A = 4, không thỏa điều kiện R.A = S.C."
 },
 "88": {
  "p": "Một bộ không tham gia được vào phép kết ",
  "e": "Bộ không khớp với bộ nào của quan hệ kia trong phép kết nối được gọi là bộ treo (dangling tuple); kết nối tự nhiên/theta loại bỏ chúng, còn kết nối ngoài giữ lại và điền NULL. \"Bộ con\", \"bộ cha\", \"bộ láng giềng\" không phải thuật ngữ của đại số quan hệ."
 },
 "89": {
  "p": "(TRUE OR NULL) trả về:",
  "e": "Trong logic ba giá trị của SQL, NULL trong biểu thức logic được xem là UNKNOWN. Phép OR cho TRUE nếu ít nhất một vế là TRUE, bất kể vế kia là gì, nên TRUE OR UNKNOWN = TRUE. (Ngược lại, FALSE OR UNKNOWN mới cho UNKNOWN.)"
 },
 "90": {
  "p": "Chọn một phát biểu đúng:",
  "e": "Trong SQL, mọi phép so sánh có NULL (kể cả NULL = NULL) đều cho giá trị chân lý UNKNOWN, không phải TRUE hay FALSE; vì vậy phải dùng IS NULL để kiểm tra. Nhận định \"hai giá trị null bằng nhau\" sai vì NULL = NULL không cho TRUE; nhận định trả về FALSE cũng sai vì kết quả là UNKNOWN (ví dụ NOT(NULL = 1) vẫn là UNKNOWN chứ không thành TRUE)."
 },
 "91": {
  "p": "Với những giá trị nào của x, y và z (kể ",
  "e": "Với x = NULL, y = 0, z = 4: x <= 100 là UNKNOWN; y >= 15 là FALSE, z = 35 là FALSE nên phần OR là FALSE và NOT(...) là TRUE. UNKNOWN AND TRUE = UNKNOWN.\nCác bộ còn lại không có NULL: x = -2, 3 hoặc 2 đều <= 100 (TRUE); y = -2, 0, -1 đều < 15 và z = -2, 7, 6 đều khác 35, nên NOT(...) là TRUE và cả biểu thức là TRUE."
 },
 "92": {
  "p": "Chọn một phát biểu đúng:",
  "e": "Trong SQL, so sánh hai NULL (NULL = NULL) không bao giờ cho TRUE mà cho UNKNOWN, nên không thể coi hai giá trị null nào là bằng nhau. Nhận định \"hai giá trị null bằng nhau\" vì thế sai; nhận định phép so sánh có NULL trả về FALSE cũng sai vì kết quả là UNKNOWN."
 },
 "93": {
  "p": "Theo định nghĩa, một giao dịch cơ sở dữ ",
  "e": "Tính cô lập (isolation) quy định cách thức và thời điểm thay đổi của một giao dịch trở nên nhìn thấy được với các giao dịch đồng thời khác, sao cho mỗi giao dịch thực hiện như thể chạy một mình. Nguyên tắc \"tất cả hoặc không có gì\" là tính nguyên tố; không vi phạm ràng buộc toàn vẹn là tính nhất quán; thay đổi đã commit tồn tại vĩnh viễn là tính bền vững."
 },
 "94": {
  "p": "Ký tự đại diện nào được dùng trong so kh",
  "e": "Trong so khớp mẫu LIKE của SQL, \"%\" thay cho một chuỗi bất kỳ gồm 0 hoặc nhiều ký tự, còn \"_\" thay cho đúng một ký tự. \"?\" không phải ký tự đại diện trong SQL chuẩn (nó chỉ dùng trong một số công cụ như MS Access), nên cả hai mô tả về \"?\" đều không đúng."
 },
 "95": {
  "p": "Giả sử có thể hiện quan hệ R(A,B,C) như ",
  "e": "Giá trị C lớn nhất là 9 nên điều kiện C > 10 không giữ lại bộ nào. Các hàm tổng hợp SUM, AVG, MIN, MAX trên tập rỗng trả về NULL (chỉ COUNT trả về 0), nên kết quả là NULL chứ không phải 0. Các giá trị 3 hay 10 không tương ứng với tập bộ nào thỏa điều kiện."
 },
 "96": {
  "p": "Chọn phát biểu đúng nhất về PRIMARY KEY:",
  "e": "Cả bốn nhận định đều đúng về PRIMARY KEY: nó định danh duy nhất mỗi bản ghi; giá trị khóa chính không được trùng lặp; các cột khóa chính không được chứa NULL (khác với UNIQUE); và mỗi bảng chỉ có tối đa một khóa chính (dù khóa có thể gồm nhiều cột), thực tế mỗi bảng nên có một khóa chính. Vì vậy \"Tất cả các phương án khác đều đúng\"."
 },
 "97": {
  "p": "Ràng buộc khóa ngoại được tạo bằng cách ",
  "e": "Khóa ngoại được khai báo bằng từ khóa REFERENCES, ví dụ: presC# INT REFERENCES MovieExec(cert#) hoặc FOREIGN KEY (presC#) REFERENCES MovieExec(cert#). \"POINT TO\" và \"REFER\" không phải từ khóa của SQL."
 },
 "98": {
  "p": "Chỉ mục hữu ích nhất trên một quan hệ là",
  "e": "Theo giáo trình, chỉ mục trên khóa hữu ích nhất vì truy vấn chỉ định giá trị khóa rất phổ biến, và vì mỗi giá trị khóa ứng với tối đa một bộ nên chỉ mục chỉ trả về 0 hoặc 1 bộ, chỉ cần đọc rất ít khối đĩa. Hai nhận định còn lại không phải lý do: chỉ mục trên thuộc tính không khóa không vốn dĩ chậm hơn, và mọi chỉ mục, dù trên khóa hay không, đều làm thao tác cập nhật tốn thêm chi phí. Vì vậy \"Tất cả các phương án khác đều đúng\" cũng sai."
 },
 "99": {
  "p": "Các thao tác SQL được thực hiện trong kh",
  "e": "Trong môi trường SQL, các thao tác thực hiện trong lúc một kết nối (connection) giữa client và server đang hoạt động tạo thành một phiên (session). Danh mục (catalog) là tập các lược đồ; mô-đun (module) là chương trình ứng dụng chứa mã SQL, không phải chuỗi thao tác trong một kết nối."
 },
 "100": {
  "p": "Trong PSM, điểm khác nhau giữa thủ tục l",
  "e": "Trong SQL/PSM, hàm (CREATE FUNCTION) khai báo kiểu trả về và dùng câu lệnh RETURN để trả giá trị; thủ tục (CREATE PROCEDURE) không có giá trị trả về mà truyền kết quả qua tham số OUT/INOUT. Cả thủ tục và hàm đều có thể khai báo biến cục bộ (DECLARE) và dùng vòng lặp (LOOP, WHILE, FOR), nên hai nhận định đó không phải điểm khác nhau."
 },
 "101": {
  "p": "Mục tiêu của cơ sở dữ liệu đối tượng – q",
  "e": "Nhận định đúng. Cơ sở dữ liệu đối tượng – quan hệ mở rộng mô hình quan hệ bằng các khái niệm hướng đối tượng như kiểu do người dùng định nghĩa, phương thức, tham chiếu và kế thừa, nhằm thu hẹp khoảng cách giữa các mô hình khái niệm/ORM (dùng lớp, kế thừa) và cơ sở dữ liệu quan hệ thuần túy vốn không hỗ trợ trực tiếp các khái niệm này."
 },
 "102": {
  "p": "Chọn phát biểu đúng:",
  "e": "Cả ba nhận định đều đúng theo SQL đối tượng – quan hệ. UDT có thể làm kiểu của một bảng (CREATE TABLE MovieStar OF StarType), có thể làm kiểu của một thuộc tính (ví dụ address AddressType), và được định nghĩa bằng CREATE TYPE T AS <kiểu nguyên thủy> hoặc CREATE TYPE T AS (<danh sách khai báo thuộc tính>). Vì vậy \"Tất cả các phương án khác đều đúng\"."
 },
 "103": {
  "p": "______ là tập hợp các khai báo đánh dấu ",
  "e": "Định nghĩa kiểu tài liệu (DTD – Document Type Definition) là tập các khai báo đánh dấu (ELEMENT, ATTLIST…) định nghĩa kiểu tài liệu cho các ngôn ngữ họ SGML như SGML, XML, HTML. Các tên \"Document Definition Language\", \"Document Manipulation Language\", \"Document Control Language\" không phải thuật ngữ chuẩn, chỉ là phỏng theo tên DDL/DML/DCL của SQL."
 },
 "104": {
  "p": "Một tài liệu ____ định nghĩa cấu trúc củ",
  "e": "DTD liệt kê các phần tử, thuộc tính hợp lệ và quy tắc lồng nhau của chúng, nhờ đó định nghĩa cấu trúc tài liệu XML (tài liệu tuân theo DTD là hợp lệ – valid). Bản thân XML là ngôn ngữ đánh dấu chứa dữ liệu; XSLT dùng để biến đổi tài liệu XML; SGML là ngôn ngữ đánh dấu tổng quát mà XML được rút gọn từ đó."
 },
 "105": {
  "p": "____ là khung làm việc trong đó dữ liệu ",
  "e": "Môi trường SQL (SQL environment) là khung làm việc trong đó dữ liệu tồn tại và các thao tác SQL được thực thi; nó gồm các cụm (cluster), danh mục (catalog), lược đồ, cùng các client/server và kết nối. Câu lệnh SQL chỉ là một thao tác; bộ phân tích cú pháp và bộ tối ưu hóa là các thành phần bên trong DBMS xử lý truy vấn."
 },
 "106": {
  "p": "Cơ sở dữ liệu đồ thị là gì?",
  "e": "Cơ sở dữ liệu đồ thị lưu thông tin bằng cấu trúc đồ thị: nút biểu diễn thực thể, cạnh biểu diễn mối liên kết, và cả nút lẫn cạnh có thể mang thuộc tính (ví dụ Neo4j). Cấu trúc cây là đặc trưng của mô hình phân cấp; cấu trúc bảng là đặc trưng của cơ sở dữ liệu quan hệ."
 },
 "107": {
  "p": "Cơ sở dữ liệu là gì?",
  "e": "Cơ sở dữ liệu là tập hợp thông tin được tổ chức để có thể dễ dàng truy cập, quản lý và cập nhật; điểm cốt lõi là tính tổ chức và khả năng khai thác. Các mô tả \"tập hợp các tệp dữ liệu\", \"tập các bản ghi\", \"tập các bộ\" chỉ nói đến hình thức lưu trữ ở một mô hình cụ thể, thiếu yếu tố tổ chức phục vụ truy cập và quản lý nên không phải định nghĩa đầy đủ."
 },
 "108": {
  "p": "______ là một tập hợp các chương trình c",
  "e": "Hệ quản trị cơ sở dữ liệu (DBMS) là tập chương trình đa năng cung cấp chức năng định nghĩa, xây dựng, thao tác và duy trì cơ sở dữ liệu cho nhiều ứng dụng. MSSQL và DB2 chỉ là tên các sản phẩm DBMS cụ thể (của Microsoft và IBM), không phải khái niệm; DBS (hệ cơ sở dữ liệu) là tổng thể gồm cơ sở dữ liệu và DBMS."
 },
 "109": {
  "p": "Ngày nay, hai mô hình dữ liệu quan trọng",
  "e": "Theo giáo trình, hai mô hình dữ liệu quan trọng hiện nay là mô hình quan hệ (bao gồm các mở rộng đối tượng – quan hệ) và mô hình bán cấu trúc (bao gồm XML và các chuẩn liên quan). Mô hình mạng (và mô hình phân cấp) là các mô hình cũ, ít dùng; tệp phẳng không phải mô hình dữ liệu chủ đạo của các DBMS hiện đại."
 },
 "110": {
  "p": "Ngày nay, trong một DBMS hiện đại, các t",
  "e": "Trong kiến trúc DBMS, bộ biên dịch truy vấn (query compiler) phân tích cú pháp truy vấn, chuyển thành cây biểu thức đại số quan hệ rồi tối ưu hóa thành kế hoạch thực thi. Bộ máy thực thi (execution engine) chỉ chạy kế hoạch đó; bộ quản lý bộ đệm (buffer manager) quản lý việc đưa khối dữ liệu giữa đĩa và bộ nhớ chính. Vì vậy \"Tất cả các phương án khác đều đúng\" sai."
 },
 "111": {
  "p": "Người chịu trách nhiệm về cấu trúc hay l",
  "e": "Người quản trị cơ sở dữ liệu (DBA) chịu trách nhiệm về cấu trúc hay lược đồ của cơ sở dữ liệu: thiết kế, tạo, sửa đổi lược đồ, cấp quyền truy cập và bảo đảm hiệu năng. Người dùng cuối chỉ truy vấn, cập nhật dữ liệu qua ứng dụng; người phân tích cơ sở dữ liệu chủ yếu thu thập yêu cầu và phân tích dữ liệu, không phải người chịu trách nhiệm về lược đồ."
 },
 "112": {
  "p": "Người quản trị cơ sở dữ liệu (DBA) còn đ",
  "e": "Theo ngân hàng đề (dựa trên tài liệu trắc nghiệm phổ biến), DBA còn được gọi là điều phối viên cơ sở dữ liệu hoặc lập trình viên cơ sở dữ liệu, vì DBA điều phối mọi hoạt động liên quan đến cơ sở dữ liệu và thường trực tiếp viết mã (script, thủ tục) để quản trị. Nhà phân tích cơ sở dữ liệu và người mô hình hóa cơ sở dữ liệu là những vai trò thiết kế khác; \"Database Tuner\" không phải chức danh thông dụng, tinh chỉnh hiệu năng chỉ là một nhiệm vụ của DBA."
 },
 "113": {
  "p": "Ngôn ngữ định nghĩa dữ liệu (DDL) được d",
  "e": "DDL (Data Definition Language) dùng để khai báo lược đồ cơ sở dữ liệu: tạo, sửa, xóa bảng, khung nhìn, chỉ mục… bằng CREATE, ALTER, DROP. Truy vấn và sửa đổi dữ liệu (SELECT, INSERT, UPDATE, DELETE) thuộc về DML; kết nối tới cơ sở dữ liệu không phải chức năng của DDL. Vì vậy «Tất cả các phương án khác đều đúng» cũng sai."
 },
 "114": {
  "p": "Tập con nào của các lệnh SQL được dùng đ",
  "e": "Các lệnh thao tác với cấu trúc cơ sở dữ liệu (tạo, sửa, xóa bảng, khung nhìn, chỉ mục) như CREATE TABLE, ALTER TABLE, DROP TABLE thuộc DDL. DML làm việc với dữ liệu bên trong bảng (SELECT, INSERT, UPDATE, DELETE), còn DCL quản lý quyền truy cập (GRANT, REVOKE). Do đó không thể nói cả ba đều đúng."
 },
 "115": {
  "p": "Thành phần nào sau đây là một phần của m",
  "e": "Theo giáo trình, một mô hình dữ liệu gồm ba thành phần: cấu trúc của dữ liệu (ví dụ quan hệ là bảng), các phép toán trên dữ liệu (truy vấn, sửa đổi) và các ràng buộc trên dữ liệu (khóa, miền giá trị…). Cả ba phương án nội dung đều là thành phần của mô hình dữ liệu nên «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "116": {
  "p": "\"R(A,B,C,D)\" là ví dụ về:",
  "e": "«R(A,B,C,D)» chỉ nêu tên quan hệ và danh sách thuộc tính, không có bộ dữ liệu nào, nên đó là một lược đồ quan hệ. Một quan hệ hay một thể hiện quan hệ là tập các bộ cụ thể tại một thời điểm; «thể hiện lược đồ» không phải là cách gọi đúng cho ký hiệu này."
 },
 "117": {
  "p": "Câu lệnh nào được dùng để xóa cột có tên",
  "e": "Cú pháp SQL chuẩn để xóa một cột là ALTER TABLE R DROP COLUMN D; (có thể viết gọn DROP D). Khi xóa cột không cần ghi kiểu dữ liệu. SQL không có mệnh đề DELETE COLUMN; DELETE là lệnh DML để xóa các hàng."
 },
 "118": {
  "p": "Khóa chính là gì?",
  "e": "Khóa chính là (các) trường có giá trị xác định duy nhất mỗi hàng (bộ) trong bảng, không được trùng và không được NULL. Nó không dùng để định danh bảng trong cơ sở dữ liệu. Thiết lập mối liên kết giữa hai bảng là vai trò của khóa ngoại (tham chiếu tới khóa chính của bảng khác), và khóa không liên kết hai cơ sở dữ liệu."
 },
 "119": {
  "p": "Câu lệnh nào được dùng để thêm cột có tê",
  "e": "Cú pháp thêm cột là ALTER TABLE R ADD D <kiểu dữ liệu>; (theo chuẩn có thể viết ADD COLUMN D …). Khi thêm cột phải chỉ rõ kiểu dữ liệu. SQL không có từ khóa ADD ATTRIBUTE hay ADD PROPERTY."
 },
 "120": {
  "p": "Lệnh nào sau đây KHÔNG phải là lệnh DML?",
  "e": "GRANT là lệnh cấp quyền, thuộc DCL (ngôn ngữ điều khiển dữ liệu), không phải DML. DELETE, INSERT, UPDATE đều thao tác trên dữ liệu trong bảng nên là lệnh DML."
 },
 "121": {
  "p": "Phép toán quan hệ ghép tất cả các cặp hà",
  "e": "Phép tích Descartes R × S ghép mỗi hàng của R với mọi hàng của S, tức là tạo ra tất cả các cặp hàng có thể (|R|·|S| hàng). Phép hợp gộp các bộ của hai quan hệ cùng lược đồ; phép kết nối chỉ giữ các cặp thỏa điều kiện kết nối; phép chọn lọc các hàng của một quan hệ theo điều kiện."
 },
 "122": {
  "p": "Cho R(ABCDEFGH) thỏa mãn các phụ thuộc h",
  "e": "Tính bao đóng vế trái của từng phụ thuộc hàm với F = {A->B, CH->A, B->E, BD->C, EG->H, DE->F}:\n{ADG}+: A->B được B; B->E được E; BD->C được C; EG->H được H; DE->F được F. {ADG}+ = ABCDEFGH chứa C và H nên ADG -> CH đúng.\n{CGH}+ = ABCEGH, không có F nên CGH -> BF không suy ra được.\n{ACG}+ = ABCEGH, không có D nên ACG -> DH sai.\n{BCD}+ = BCDEF, không có H nên BCD -> FH sai."
 },
 "123": {
  "p": "Xét quan hệ có lược đồ R(A, B, C, D) và ",
  "e": "Với F = {BC->D, D->A, A->B}:\n{BC}+: BC->D được D, D->A được A, nên {BC}+ = ABCD; B+ = B và C+ = C không đủ, nên BC là khóa.\n{BD}+ = ABD, D+ = ABD, {AB}+ = AB: đều thiếu C nên không phải khóa. Nhận xét C không xuất hiện ở vế phải của phụ thuộc hàm nào nên mọi khóa phải chứa C. (Các khóa của R là AC, BC, CD.)"
 },
 "124": {
  "p": "Cho lược đồ quan hệ R(A,B,C) và tập phụ ",
  "e": "Với F = {AB->C, B->A, C->B}:\nB+: B->A được A, AB->C được C, nên B+ = ABC, B là khóa.\nC+: C->B được B, B->A được A, nên C+ = ABC, C là khóa.\nA+ = A, không phải khóa; mọi tập chứa A mà là khóa thì đều chứa B hoặc C nên không tối thiểu. Vậy các khóa là B và C, thuộc tính khóa là B và C; A là thuộc tính không khóa."
 },
 "125": {
  "p": "Cho quan hệ R(ABCDE) với các phụ thuộc h",
  "e": "Với F = {D->C, CE->A, D->A, AE->D}, B không xuất hiện ở vế phải nên mọi khóa phải chứa B; E cũng vậy.\n{ABE}+: AE->D được D, D->C được C, nên {ABE}+ = ABCDE; bỏ bớt thuộc tính: {BE}+ = BE, {AB}+ = AB, {AE}+ = ACDE đều không đủ, nên ABE là khóa (tối thiểu).\nABCDE chỉ là siêu khóa; {CDE}+ = ACDE thiếu B; {BD}+ = ABCD thiếu E. (Các khóa của R là ABE, BCE, BDE.)"
 },
 "126": {
  "p": "Một tập thuộc tính tạo thành ____ của mộ",
  "e": "Đây chính là định nghĩa khóa (ràng buộc khóa): không có hai bộ nào trong cùng một thể hiện quan hệ trùng nhau trên toàn bộ các thuộc tính của khóa. Khóa ngoại là ràng buộc tham chiếu tới khóa của quan hệ khác, cho phép trùng lặp; «khóa chỉ mục» hay «khóa trigger» không phải là khái niệm ràng buộc này."
 },
 "127": {
  "p": "Giả sử ta có quan hệ R(ABCD) với các phụ",
  "e": "Tính bao đóng vế trái: {BC}+ = ABC (thiếu D); {AD}+ = {CD}+ = {BD}+ = ABCD. Các khóa của R là AD, BD, CD.\nPhụ thuộc hàm BC -> A không tầm thường và BC không phải siêu khóa, nên vi phạm BCNF. Vậy R không ở BCNF (R vẫn ở 3NF vì A là thuộc tính khóa). Hai phát biểu «ở BCNF» và «không ở BCNF» mâu thuẫn nên «tất cả đều đúng» sai, và vì có một phát biểu đúng nên «tất cả đều sai» cũng sai."
 },
 "128": {
  "p": "Quan hệ R(ABCD) có các phụ thuộc hàm sau",
  "e": "{AB}+: AB->C được C, ABC->D được D, nên {AB}+ = ABCD; A+ = A, B+ = B nên AB là khóa duy nhất (A, B không xuất hiện ở vế phải nên mọi khóa phải chứa AB).\nXét AC -> D: {AC}+ = ACD, AC không phải siêu khóa, và D không phải thuộc tính khóa. Phụ thuộc này vi phạm 3NF, nên R không ở 3NF và do đó cũng không ở BCNF."
 },
 "129": {
  "p": "Chuẩn hóa là quá trình phân tích lược đồ",
  "e": "Chuẩn hóa tách lược đồ dựa trên phụ thuộc hàm và khóa để giảm dư thừa dữ liệu, từ đó giảm các dị thường: dị thường chèn, dị thường xóa và dị thường cập nhật. Cả ba phương án nội dung đều là mục tiêu của chuẩn hóa nên «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "130": {
  "p": "Xét các phát biểu sau:\n(a) Với mọi lược ",
  "e": "(a) đúng: thuật toán tổng hợp 3NF luôn cho phép tách vừa kết nối không mất thông tin vừa bảo toàn phụ thuộc, với mọi lược đồ. Vì vậy (b) sai.\n(d) đúng và (c) sai: tách về BCNF luôn kết nối không mất thông tin nhưng không phải lúc nào cũng bảo toàn phụ thuộc. Ví dụ R(A,B,C) với AB->C, C->B: mọi phép tách BCNF đều làm mất phụ thuộc AB->C."
 },
 "131": {
  "p": "Xét các phát biểu sau:\n(a)Mọi quan hệ ở ",
  "e": "Các dạng chuẩn lồng nhau: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF. Do đó (a) mọi quan hệ 3NF đều ở 2NF và (b) mọi quan hệ 2NF đều ở 1NF là đúng. Chiều ngược lại không đúng: một quan hệ ở 1NF có thể có phụ thuộc bộ phận hoặc bắc cầu, nên chưa chắc ở 3NF hay BCNF; vì vậy (c) và (d) sai."
 },
 "132": {
  "p": "\"Chuẩn hóa\" là gì?",
  "e": "Chuẩn hóa nhằm loại bỏ thông tin dư thừa (thông qua tách bảng theo phụ thuộc hàm) và tổ chức dữ liệu để các thay đổi về sau dễ thực hiện, không gây dị thường cập nhật. Mục tiêu không phải là giảm, bớt hay thêm cột cho nhanh hơn; thực tế chuẩn hóa thường tăng số bảng và có thể làm truy vấn chậm hơn do phải kết nối."
 },
 "133": {
  "p": "Đâu là các nguyên tắc hướng dẫn khi thiế",
  "e": "Các nguyên tắc hướng dẫn thiết kế lược đồ quan hệ gồm: giảm giá trị dư thừa trong các bộ (tránh dị thường cập nhật), giảm giá trị NULL trong các bộ (tránh lãng phí và khó hiểu nghĩa), và chuẩn hóa lược đồ, thường tới ít nhất 3NF. Theo ngân hàng đề, cả ba phương án nội dung đều là nguyên tắc nên «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "134": {
  "p": "Bất kể các giao dịch khác đang làm gì, m",
  "e": "Tính cô lập (Isolation) yêu cầu mỗi giao dịch thực hiện như thể không có giao dịch nào khác chạy đồng thời, nên nó luôn thấy đúng dữ liệu như khi bắt đầu, bất kể giao dịch khác làm gì. Tính nguyên tố là «tất cả hoặc không có gì»; tính nhất quán là giữ cơ sở dữ liệu thỏa các ràng buộc; tính bền vững là thay đổi đã commit không bị mất."
 },
 "135": {
  "p": "Xét truy vấn sau:\nSELECT * FROM R\nWHERE ",
  "e": "Trong mẫu LIKE, % khớp với một chuỗi bất kỳ gồm không, một hoặc nhiều ký tự. Vì vậy '%a%' khớp mọi chuỗi chứa chữ a ở bất kỳ vị trí nào, kể cả chuỗi chỉ là 'a'. Ký tự đại diện khớp đúng một ký tự là dấu gạch dưới _."
 },
 "136": {
  "p": "Với SQL, làm thế nào để chọn tất cả các ",
  "e": "Muốn so khớp mẫu phải dùng LIKE, và mẫu 'a%' nghĩa là ký tự đầu là a, theo sau là chuỗi bất kỳ, tức bắt đầu bằng a. FirstName='a' chỉ khớp đúng chuỗi 'a'; LIKE '%a' khớp chuỗi kết thúc bằng a; FirstName='%a%' dùng phép so sánh bằng nên % chỉ là ký tự thường, không phải ký tự đại diện."
 },
 "137": {
  "p": "Từ khóa ESCAPE có ý nghĩa gì?",
  "e": "Trong LIKE, % và _ là ký tự đại diện. Mệnh đề ESCAPE khai báo một ký tự thoát để biến % hoặc _ đứng sau nó thành ký tự thường, nhờ đó so khớp được chuỗi thực sự chứa «%» hoặc «_», ví dụ: s LIKE '%x%%' ESCAPE 'x' tìm chuỗi chứa ký tự %. SQL có từ khóa ESCAPE; «?», «*», «@», «$» không phải ký tự đại diện của LIKE nên không cần thoát."
 },
 "138": {
  "p": "Toán tử BETWEEN trong SQL:",
  "e": "BETWEEN chỉ định một khoảng giá trị để kiểm tra: x BETWEEN a AND b tương đương x >= a AND x <= b (bao gồm hai đầu mút). Các bảng lấy dữ liệu được chỉ định trong FROM, còn khóa chính được khai báo bằng PRIMARY KEY. Vì có phát biểu đúng nên «Tất cả các phương án khác đều sai» không đúng."
 },
 "139": {
  "p": "Ràng buộc toàn vẹn tham chiếu kiểm soát ",
  "e": "Ràng buộc toàn vẹn tham chiếu (khóa ngoại) yêu cầu giá trị khóa ngoại trong một bảng phải xuất hiện ở khóa (chính) của bảng được tham chiếu. Nó kiểm soát mối liên kết giữa các bảng trong cùng một cơ sở dữ liệu, không phải giữa các thuộc tính trong một bảng, giữa các thao tác của đối tượng hay giữa các thể hiện cơ sở dữ liệu."
 },
 "140": {
  "p": "Tính toàn vẹn của cơ sở dữ liệu đảm bảo ",
  "e": "Toàn vẹn dữ liệu đảm bảo dữ liệu trong cơ sở dữ liệu đồng thời chính xác, hợp lệ (thỏa miền giá trị và các ràng buộc) và nhất quán (không mâu thuẫn giữa các bảng, ví dụ nhờ toàn vẹn tham chiếu). Các phương án còn lại chỉ nêu hai trong ba yếu tố nên chưa đầy đủ."
 },
 "141": {
  "p": "Phát biểu nào sau đây đúng nhất?",
  "e": "Cả ba nhận định đều đúng: chỉ mục thiết kế kém hoặc thiếu chỉ mục là nguyên nhân phổ biến gây nghẽn hiệu năng; thiết kế chỉ mục hiệu quả là yếu tố then chốt cho hiệu năng; và chọn chỉ mục là sự cân bằng, vì chỉ mục tăng tốc truy vấn nhưng làm chậm INSERT/UPDATE/DELETE do phải cập nhật chỉ mục. Vì vậy «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "142": {
  "p": "Khung nhìn (view) là gì?",
  "e": "Khung nhìn là một bảng ảo được định nghĩa bằng một truy vấn; dữ liệu không được lưu riêng mà được tính từ các bảng cơ sở mỗi khi dùng, nên khung nhìn không thuộc lược đồ lưu trữ vật lý như các bảng thật. Nó không phải sơ đồ cơ sở dữ liệu, và «thủ tục lưu trữ đặc biệt thực thi khi có sự kiện» là mô tả của trigger."
 },
 "143": {
  "p": "Có thể cài đặt cấu trúc nào cho cơ sở dữ",
  "e": "Chỉ mục là cấu trúc dữ liệu phụ (ví dụ B-cây, bảng băm) giúp tìm nhanh các bộ có giá trị cho trước trên thuộc tính được đánh chỉ mục, nhờ đó tăng tốc đọc bảng. Trigger là hành động tự động khi có sự kiện; thủ tục lưu trữ là đoạn mã lưu trên server; synonym chỉ là tên thay thế cho một đối tượng. Không cái nào trong số đó nhằm tăng tốc đọc bảng."
 },
 "144": {
  "p": "Thông thường, một DBMS cho phép ta xây d",
  "e": "Hầu hết DBMS cho phép tạo chỉ mục trên một hoặc nhiều thuộc tính (chỉ mục ghép), ví dụ CREATE INDEX KeyIndex ON Movies(title, year);. Vì vậy «nhiều» là đáp án đúng nhất; «chỉ một», «hai», «ba» đều là giới hạn không đúng."
 },
 "145": {
  "p": "Giả sử khung nhìn cập nhật được Paramoun",
  "e": "Với khung nhìn cập nhật được, DBMS chuyển thao tác chèn/sửa/xóa trên khung nhìn thành thao tác tương ứng trên quan hệ cơ sở Movies. Xóa khung nhìn ParamountMovies chỉ xóa định nghĩa khung nhìn, không ảnh hưởng Movies. Ngược lại, DROP Movies làm khung nhìn không dùng được nữa chứ không tự động xóa định nghĩa khung nhìn đó (trừ khi dùng CASCADE)."
 },
 "146": {
  "p": "Tại sao nên sử dụng thủ tục lưu trữ?",
  "e": "Tất cả các lý do đều đúng: thủ tục lưu trữ được biên dịch và lưu kế hoạch thực thi nên chạy nhanh hơn; client chỉ gửi lời gọi thủ tục thay vì nhiều câu lệnh nên giảm lưu lượng mạng; logic được đóng gói, tái sử dụng (lập trình mô-đun); và có thể cấp quyền thực thi thủ tục mà không cấp quyền trực tiếp trên bảng, đóng vai trò cơ chế bảo mật."
 },
 "147": {
  "p": "Trong UML, một _____ giữa các lớp được g",
  "e": "Trong UML, association (kết hợp) là mối liên kết hai ngôi giữa hai lớp, tương ứng với mối liên kết hai ngôi trong E/R, có ghi bội số ở hai đầu. UML không biểu diễn trực tiếp mối liên kết nhiều ngôi bằng association; muốn vậy phải dùng một lớp liên kết hoặc lớp trung gian."
 },
 "148": {
  "p": "Khi nào một thực thể được gọi là \"yếu\"?\n",
  "e": "Tập thực thể yếu là tập thực thể mà các thuộc tính của nó không đủ để định danh thực thể (b), nên phải dựa vào khóa của tập thực thể khác thông qua mối liên kết hỗ trợ (c). «Yếu» không liên quan tới ý nghĩa đời thực như bệnh nhân, người già (a), và tập thực thể yếu vẫn cần thiết trong sơ đồ (d)."
 },
 "149": {
  "p": "Xét phát biểu sau:\n\"Khi vẽ sơ đồ ERD, nế",
  "e": "Đây là nguyên tắc chọn đúng loại phần tử: quyết định một khái niệm nên là tập thực thể hay chỉ là thuộc tính. Nếu tập thực thể chỉ có thuộc tính khóa (ngoài tên) và nằm ở phía «một» của mối liên kết nhiều–một, thì nên thay nó bằng một thuộc tính của tập thực thể kia. Nguyên tắc tránh dư thừa nói về không lưu một thông tin nhiều lần; nguyên tắc trung thực nói về phản ánh đúng thực tế."
 },
 "150": {
  "p": "Khi vẽ sơ đồ ERD:\n(a)Các tập thực thể và",
  "e": "Các nguyên tắc thiết kế E/R gồm: trung thực, phản ánh đúng thực tế (a); đơn giản, không đưa vào nhiều phần tử hơn mức cần thiết (c); chọn đúng mối liên kết và loại phần tử (d). Phát biểu (b) sai vì tránh dư thừa là một nguyên tắc quan trọng: dư thừa gây lãng phí và dị thường khi cập nhật."
 },
 "151": {
  "p": "Một thực thể yếu",
  "e": "Thực thể yếu là thực thể không có đủ thuộc tính khóa của riêng mình để định danh; khóa của nó gồm một phần thuộc tính của nó (khóa bộ phận) cộng với khóa của tập thực thể chủ. Nó phụ thuộc vào thực thể khác nên phát biểu «không phụ thuộc» sai; và nó vẫn có thể có thuộc tính khóa bộ phận nên «không có thuộc tính khóa nào» là không chính xác."
 },
 "152": {
  "p": "Cho ba quan hệ R(A,B), S(C,D) và T(E,F).",
  "e": "Chạy truy vấn: các bộ (A,B,C,D,E,F) thỏa B = C và D = E là\n(0,1,1,0,0,1), (0,1,1,1,1,0), (0,1,1,1,1,1), (1,0,0,1,1,0), (1,0,0,1,1,1), (1,1,1,0,0,1), (1,1,1,1,1,0), (1,1,1,1,1,1).\nNhóm theo (A,F):\n(0,0): 1 bộ, bị loại bởi HAVING.\n(0,1): 2 bộ, SUM(C)=2, SUM(D)=1 cho (0,1,2,1).\n(1,0): 2 bộ, SUM(C)=1, SUM(D)=2 cho (1,0,1,2).\n(1,1): 3 bộ với (C,D) = (0,1), (1,0), (1,1), SUM(C)=2, SUM(D)=2 cho (1,1,2,2).\nVậy (1,1,2,2) xuất hiện; (1,1,2,1) và (1,1,1,1) thì không."
 },
 "153": {
  "p": "Chọn phát biểu đúng",
  "e": "SUM, AVG, MIN, MAX và COUNT(thuộc tính) đều bỏ qua giá trị NULL. Ngoại lệ là COUNT, cụ thể COUNT(*) đếm mọi bộ kể cả bộ chứa NULL. Vì vậy phát biểu nêu COUNT là ngoại lệ là đúng; SUM, AVG, MIN, MAX đều bỏ qua NULL nên các phát biểu nêu chúng là ngoại lệ đều sai."
 },
 "154": {
  "p": "Sự khác nhau giữa mệnh đề WHERE và mệnh ",
  "e": "WHERE lọc từng hàng trước khi gom nhóm, còn HAVING lọc các nhóm sau GROUP BY và thường chứa hàm tổng hợp. Vì vậy chúng không như nhau, và không thể dùng hàm tổng hợp trực tiếp trong WHERE (ví dụ WHERE SUM(x) > 5 là lỗi; phải viết ở HAVING)."
 },
 "155": {
  "p": "Giả sử quan hệ R(a,b,c) có các bộ sau:\nA",
  "e": "Gom nhóm theo a:\na=1: b = {1,2}, SUM(b)=3, không thỏa > 3 nên bị loại.\na=2: b = {1,3,4}, SUM(b)=8 > 3, COUNT(DISTINCT b)=3 cho (2,3).\na=3: b = {2,3}, SUM(b)=5 > 3, COUNT(DISTINCT b)=2 cho (3,2).\nKết quả {(2,3), (3,2)}, nên (2,3) có trong kết quả. Các bộ (2,10), (3,7), (3,12) không có trong kết quả vì số đếm của nhóm a=2 là 3 và của nhóm a=3 là 2."
 },
 "156": {
  "p": "Câu lệnh SQL sau làm gì:\nSELECT Customer",
  "e": "GROUP BY Customer tạo một nhóm cho mỗi khách hàng, COUNT(Order) đếm số đơn trong nhóm, và HAVING COUNT(Order) > 5 chỉ giữ các khách hàng có nhiều hơn 5 đơn. Kết quả là danh sách các khách hàng đã đặt hơn 5 đơn hàng, kèm số đơn của mỗi người. Truy vấn không trả về tổng số đơn của cả bảng, cũng không trả về tất cả khách hàng."
 },
 "157": {
  "p": "Quan hệ R(A,B) có thể chứa các bộ trùng ",
  "e": "GROUP BY A, B gom các bộ trùng nhau vào một nhóm, mỗi nhóm cho ra đúng một hàng, nên kết quả không bao giờ trùng lặp (tương đương SELECT DISTINCT A, B). SELECT A, B FROM R giữ nguyên các bộ trùng; truy vấn với NOT IN vẫn có thể trả về cùng một giá trị A nhiều lần; SELECT TOP 3 chỉ giới hạn số hàng, vẫn có thể có hàng trùng."
 },
 "158": {
  "p": "Bảng R(X,Y) hiện có một số bộ (lưu ý có ",
  "e": "UNION yêu cầu hai truy vấn con có cùng số cột với kiểu tương thích. R có 2 cột (X,Y) còn S có 3 cột (A,B,C), nên câu lệnh báo lỗi, không trả về kết quả nào. Đề cũng không cho số bộ cụ thể, nên các phương án nêu số hàng không có cơ sở."
 },
 "159": {
  "p": "\"Join\" (phép kết nối) là gì?",
  "e": "Phép kết nối ghép logic hai hoặc nhiều bảng theo một điều kiện. Các bảng có thể có trường chung (kết nối tự nhiên, kết nối bằng trên khóa ngoại) hoặc không có trường chung (theta-join với điều kiện bất kỳ như R.x < S.y, hay CROSS JOIN). Vì vậy giới hạn vào chỉ có hoặc chỉ không có trường chung đều sai; bí danh chỉ là cách đặt tên tạm, không phải bản chất của phép kết nối."
 },
 "160": {
  "p": "Khi kết nối R và S, muốn hiển thị tất cả",
  "e": "Với R LEFT OUTER JOIN S, mọi bộ của R (bảng bên trái) đều có mặt trong kết quả; bộ nào không khớp với S thì các cột của S nhận NULL. RIGHT OUTER JOIN giữ toàn bộ S, còn INNER JOIN chỉ giữ các cặp khớp nên có thể mất bộ của R."
 },
 "161": {
  "p": "Cho các quan hệ R(A,B) và S(B,C,D). Kết ",
  "e": "Kết nối tự nhiên R ⋈ S ghép các bộ có giá trị bằng nhau trên thuộc tính chung B và chỉ giữ một bản sao của B. Lược đồ kết quả là hợp các thuộc tính: (A, B, C, D). Kết quả không chỉ có B, và không có hai cột R.B, S.B riêng như trong tích Descartes hay theta-join."
 },
 "162": {
  "p": "Quan hệ R(x,y) hiện chỉ gồm một bộ duy n",
  "e": "Mọi phép so sánh với NULL đều cho UNKNOWN, và WHERE chỉ giữ bộ có điều kiện TRUE.\nx IS NULL: TRUE nên trả về bộ (NULL, NULL).\nx = NULL: UNKNOWN nên rỗng.\nx = y: NULL = NULL cũng là UNKNOWN nên rỗng.\nx <> 10: UNKNOWN nên rỗng.\nChạy thử bằng sqlite3 cho đúng kết quả trên."
 },
 "163": {
  "p": "(TRUE AND NULL) trả về: ???",
  "e": "Trong logic 3 giá trị của SQL, coi TRUE = 1, UNKNOWN (NULL) = 1/2, FALSE = 0; AND lấy giá trị nhỏ nhất. Vậy TRUE AND NULL = min(1, 1/2) = 1/2, tức UNKNOWN/NULL. Kết quả không thể là TRUE vì vế còn lại chưa biết, và không phải FALSE vì không vế nào chắc chắn sai."
 },
 "164": {
  "p": "Chọn phát biểu sai:",
  "e": "Phát biểu sai là «SAVE POINT sẽ đóng giao dịch khi chuỗi công việc hoàn tất». SAVEPOINT chỉ đánh dấu một điểm trong giao dịch để có thể ROLLBACK một phần về điểm đó; giao dịch chỉ kết thúc bằng COMMIT hoặc ROLLBACK. Các phát biểu còn lại đúng: SQL Server mặc định ở chế độ autocommit nên mỗi câu lệnh DML là một giao dịch; COMMIT làm thay đổi trở thành vĩnh viễn; ROLLBACK hủy mọi thay đổi của giao dịch."
 },
 "165": {
  "p": "Để sửa đổi hoặc xóa một ràng buộc đã tồn",
  "e": "Để sửa đổi hoặc xóa một ràng buộc đã có, ta phải tham chiếu tới nó bằng tên, ví dụ ALTER TABLE R DROP CONSTRAINT TenRangBuoc;. Vì vậy nên đặt tên ràng buộc khi khai báo bằng CONSTRAINT <tên>; nếu không, DBMS tự sinh tên và ta phải tra tên đó. SQL không tham chiếu ràng buộc bằng ID hay bằng thuộc tính."
 },
 "166": {
  "p": "Xem các bảng sau rồi chọn phát biểu đúng",
  "e": "Bảng ALBUM có artist_id = 3, nhưng ARTISTS chỉ có artist_id 1 và 2. Khóa ngoại artist_id tham chiếu tới một nghệ sĩ không tồn tại, nên vi phạm toàn vẹn tham chiếu. Toàn vẹn thực thể (khóa chính không NULL, không trùng) và toàn vẹn miền (giá trị đúng kiểu, đúng miền) không bị vi phạm, nên «tất cả đều đúng» sai."
 },
 "167": {
  "p": "Từ khóa IN trong SQL",
  "e": "IN kiểm tra một giá trị có bằng ít nhất một phần tử trong danh sách hoặc kết quả truy vấn con hay không, ví dụ WHERE x IN (1, 2, 3) hoặc WHERE x IN (SELECT …). IN dùng được độc lập, không gắn với DISTINCT hay INSERT; các bảng lấy hoặc xóa dữ liệu được xác định bởi FROM."
 },
 "168": {
  "p": "Chọn đáp án đúng.",
  "e": "Theo giáo trình, cả ba phát biểu đều đúng: môi trường SQL là khung để dữ liệu tồn tại và các thao tác SQL được thực thi; trong thực tế có thể hình dung nó như một DBMS đang chạy tại một hệ thống cài đặt nào đó; và trong môi trường SQL có hai loại tiến trình đặc biệt là SQL client và SQL server. Vì vậy «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "169": {
  "p": "Chọn câu lệnh đúng dưới đây để khai báo ",
  "e": "Trong DTD, các ký hiệu lặp đặt sau tên phần tử con có nghĩa: ? là không hoặc một lần, * là không hoặc nhiều lần, + là một hoặc nhiều lần, còn không có ký hiệu nghĩa là đúng một lần. Vì vậy (child-name?) mới khai báo phần tử con xuất hiện không hoặc một lần; (child-name+) bắt buộc có ít nhất một, (child-name*) cho phép lặp nhiều lần, (child-name) bắt buộc đúng một lần."
 },
 "170": {
  "p": "Cho quan hệ Employee(SSN, FNAME, LNAME, ",
  "e": "Truy vấn con SELECT MIN(SALARY) FROM Employee trả về mức lương thấp nhất, nên điều kiện SALARY IN (...) giữ lại đúng (các) nhân viên có lương bằng mức đó, kể cả khi có nhiều người cùng lương thấp nhất. Điều kiện SALARY >= ALL (SELECT SALARY ...) lại tìm người có lương cao nhất. Cách viết SALARY < MAX (SELECT ...) sai cú pháp vì MAX là hàm tổng hợp, không dùng như toán tử lượng từ trước truy vấn con. Do đã có truy vấn đúng nên «Tất cả các phương án khác đều sai» không đúng."
 },
 "171": {
  "p": "Phát biểu nào sau đây đúng?",
  "e": "Mô hình thực thể – liên kết dùng sơ đồ (hình chữ nhật cho tập thực thể, hình thoi cho mối liên kết, hình oval cho thuộc tính) để biểu diễn cấu trúc dữ liệu bằng đồ họa. Đây là thiết kế ở mức khái niệm (mức cao), không phải mức thấp, và nó chỉ mô tả cấu trúc chứ không mô tả các thao tác trên dữ liệu. Vì hai phát biểu kia sai nên «Tất cả các phương án khác đều đúng» cũng sai."
 },
 "172": {
  "p": "Trong kiến trúc ba tầng, chức năng của t",
  "e": "Kiến trúc ba tầng gồm tầng web/giao diện (tương tác với người dùng), tầng ứng dụng (thực thi logic nghiệp vụ) và tầng cơ sở dữ liệu. Tầng cơ sở dữ liệu chạy DBMS, nhận và thực thi các truy vấn do tầng ứng dụng gửi tới rồi trả kết quả về. Quản lý tương tác người dùng và xử lý logic nghiệp vụ là việc của hai tầng kia, nên «Tất cả các phương án khác đều đúng» là sai."
 },
 "173": {
  "p": "Chọn phương án đúng",
  "e": "Trong SQL, một định danh cấp quyền (người dùng hoặc vai trò) vừa có thể được người khác cấp quyền bằng GRANT, vừa có thể trao lại quyền của mình cho người khác nếu được cấp kèm WITH GRANT OPTION. Quyền đã cấp vẫn thu hồi được bằng REVOKE, và có thể cấp quyền trên khung nhìn (ví dụ GRANT SELECT ON tên_view). Do hai phát biểu kia sai nên «Tất cả các phương án khác đều đúng» cũng sai."
 },
 "174": {
  "p": "Bộ xử lý ngoại lệ (exception handler) tr",
  "e": "Trong SQL/PSM, mệnh đề <where to go next> của bộ xử lý ngoại lệ có ba lựa chọn: CONTINUE (thực thi lệnh xử lý rồi tiếp tục sau câu lệnh gây lỗi), EXIT (thực thi lệnh xử lý rồi thoát khỏi khối BEGIN...END chứa khai báo) và UNDO (giống EXIT nhưng hoàn tác mọi thay đổi mà khối đã thực hiện). Cả UNDO, EXIT và CONTINUE đều hợp lệ nên «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "175": {
  "p": "Chọn truy vấn hợp lệ để khai báo khóa ng",
  "e": "Khai báo khóa ngoại ở mức thuộc tính có dạng: tên_thuộc_tính kiểu REFERENCES bảng(cột), nên presC# INT REFERENCES MovieExec(cert#) là đúng. Viết presC# INT FOREIGN KEY không chỉ ra bảng/cột được tham chiếu nên sai cú pháp; UNIQUE KEY REFERENCES MovieExec cũng không phải cú pháp SQL hợp lệ. Vì vậy «Tất cả các phương án khác đều đúng» sai."
 },
 "176": {
  "p": "Chọn phát biểu đúng",
  "e": "XML Schema là một cách khác (mạnh hơn DTD) để cung cấp lược đồ cho tài liệu XML, và bản thân nó cũng được viết bằng XML. Nó cho phép khai báo kiểu đơn giản (integer, float, string, kiểu giới hạn bằng restriction) và kiểu phức hợp (complexType), đồng thời hỗ trợ khóa (xs:key) và khóa ngoại (xs:keyref). Cả ba phát biểu đều đúng nên «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "177": {
  "p": "Chọn cú pháp đúng của mệnh đề HAVING tro",
  "e": "Thứ tự các mệnh đề trong SQL là SELECT – FROM – WHERE – GROUP BY – HAVING. WHERE lọc từng bộ trước khi nhóm, GROUP BY tạo nhóm, sau đó HAVING mới lọc các nhóm, nên HAVING phải đứng sau GROUP BY. Đặt HAVING trước GROUP BY hoặc trước WHERE đều sai cú pháp, vì vậy «Tất cả các phương án khác đều đúng» cũng sai."
 },
 "178": {
  "p": "Chọn phương án đúng.",
  "e": "Cả ba phát biểu về thẻ XML đều đúng: thẻ là văn bản nằm trong cặp dấu ngoặc nhọn <...>; thẻ thường đi theo cặp gồm thẻ mở <foo> và thẻ đóng </foo>; ngoài ra có thẻ rỗng (thẻ đơn) dạng <foo/> không cần thẻ đóng. Do đó «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "179": {
  "p": "Cho quan hệ U(A, B, C) có 2 bộ (1,2,3) v",
  "e": "U và V có chung thuộc tính B, C nên kết nối theo (B, C).\n- Bộ (1,2,3) của U khớp với cả (2,3,10) và (2,3,11) của V, cho (1,2,3,10) và (1,2,3,11).\n- Bộ (4,5,6) không khớp bộ nào của V nên là bộ treo, được bù NULL: (4,5,6,NULL).\n- Mọi bộ của V đều đã khớp nên không có bộ treo bên V.\nKết quả có 3 bộ. Phương án chỉ có 2 bộ bỏ mất bộ treo, còn phương án có bộ (NULL,4,5,6) đặt sai giá trị vào thuộc tính."
 },
 "180": {
  "p": "Kết quả của (UNKNOWN OR TRUE) là",
  "e": "Trong logic ba giá trị của SQL, coi TRUE = 1, UNKNOWN = 1/2, FALSE = 0; phép OR lấy giá trị lớn nhất. max(1/2, 1) = 1 nên UNKNOWN OR TRUE = TRUE. Trực quan: chỉ cần một vế đúng thì OR đã đúng, bất kể vế còn lại là gì. Vì vậy kết quả không phải UNKNOWN, NULL hay FALSE."
 },
 "181": {
  "p": "Trong Java Database Connectivity (JDBC),",
  "e": "Trong JDBC, trước hết phải nạp driver và thiết lập kết nối (Connection, ví dụ qua DriverManager.getConnection), sau đó tạo đối tượng Statement hoặc PreparedStatement từ kết nối để thực thi câu lệnh SQL. Môi trường (environment) và mô tả (description) là khái niệm của SQL/CLI, còn con trỏ là khái niệm của SQL nhúng; JDBC dùng ResultSet thay cho con trỏ."
 },
 "182": {
  "p": "Chọn phương án đúng",
  "e": "Cả ba phát biểu đều mô tả đúng mô hình quan hệ – đối tượng: nó mở rộng mô hình quan hệ bằng kiểu có cấu trúc (UDT), phương thức, định danh bộ và tham chiếu; thuộc tính có thể có kiểu không nguyên tố là một quan hệ (quan hệ lồng); và kiểu thuộc tính có thể là tham chiếu tới một bộ (hoặc tập tham chiếu) có lược đồ cho trước. Vì vậy «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "183": {
  "p": "Chọn phương án đúng",
  "e": "Khung nhìn ảo chỉ lưu định nghĩa, không lưu dữ liệu về mặt vật lý; nó được định nghĩa bằng một biểu thức giống truy vấn (CREATE VIEW ... AS SELECT ...); và có thể được truy vấn như bảng thường, thậm chí có thể sửa đổi (với khung nhìn cập nhật được hoặc qua trigger INSTEAD OF). Cả ba phát biểu đều đúng nên «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "184": {
  "p": "Phát biểu nào sau đây đúng?",
  "e": "Các dạng chuẩn lồng nhau: 4NF ⊂ BCNF ⊂ 3NF, nghĩa là quan hệ ở 4NF thì chắc chắn ở BCNF, và ở BCNF thì chắc chắn ở 3NF. Chiều ngược lại không đúng: 3NF không kéo theo BCNF (3NF cho phép X->A với A là thuộc tính khóa dù X không là siêu khóa). Có phụ thuộc đa trị không làm quan hệ đạt 4NF, mà MVD không tầm thường chính là thứ có thể vi phạm 4NF."
 },
 "185": {
  "p": "Chọn phát biểu đúng",
  "e": "Truy vấn con có thể dùng theo nhiều cách: trả về một giá trị đơn (scalar) để so sánh trong WHERE; trả về một quan hệ để dùng với IN, EXISTS, ALL, ANY trong WHERE; hoặc đặt trong mệnh đề FROM như một bảng tạm, kèm biến bộ (bí danh) đặt tên cho nó. Cả ba đều đúng nên «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "186": {
  "p": "Cho quan hệ Movies(title, year, length, ",
  "e": "Cú pháp tạo khung nhìn là CREATE VIEW tên AS truy vấn; thiếu từ khóa AS là sai cú pháp. Khung nhìn cần chứa tiêu đề và tên hãng phim nên phải chọn title, studioName với điều kiện year=1980. Phiên bản chọn title, year vừa thiếu AS vừa chọn sai thuộc tính. Đã có câu lệnh đúng nên «Tất cả các phương án khác đều sai» không đúng."
 },
 "187": {
  "p": "Xét quan hệ có lược đồ R(A, B, C, D) và ",
  "e": "Tính bao đóng {A}+:\n- Khởi đầu: {A}.\n- A -> B: thêm B, được {A, B}.\n- A -> C: thêm C, được {A, B, C}.\n- C -> D: C đã có nên thêm D, được {A, B, C, D}.\nKhông thêm được gì nữa, vậy {A}+ = {A, B, C, D} (A là khóa của R). Các tập nhỏ hơn đều dừng sớm, bỏ sót phụ thuộc bắc cầu A -> C -> D."
 },
 "188": {
  "p": "Để tạo một ràng buộc (ví dụ: ràng buộc t",
  "e": "Theo SQL, muốn khai báo một ràng buộc tham chiếu tới quan hệ khác (như khóa ngoại hoặc CHECK nhắc tới bảng khác) thì phải có quyền REFERENCES trên quan hệ/thuộc tính đó. UPDATE là quyền sửa dữ liệu, EXECUTE là quyền chạy thủ tục/hàm PSM, UNDER là quyền tạo kiểu con của một kiểu do người dùng định nghĩa; không quyền nào trong số đó cho phép tạo ràng buộc."
 },
 "189": {
  "p": "Chọn phương án sai.",
  "e": "Phát biểu sai là «đại số quan hệ có thể biểu diễn đệ quy»: đại số quan hệ cơ bản không có cơ chế lặp/đệ quy, nên không biểu diễn được các truy vấn như bao đóng bắc cầu với độ sâu tùy ý; đây chính là điểm Datalog đệ quy mạnh hơn. Các phát biểu còn lại đúng: mọi phép toán đại số quan hệ cơ bản đều viết được bằng luật Datalog, mỗi luật Datalog (an toàn) đều chuyển được thành biểu thức đại số quan hệ, và Datalog làm việc trên tập hợp nên không hỗ trợ các phép toán túi."
 },
 "190": {
  "p": "Trong DTD, điểm khác biệt chính giữa PCD",
  "e": "PCDATA (parsed character data) là văn bản được parser phân tích: thẻ bên trong được coi là đánh dấu và thực thể (như &lt;) được khai triển. CDATA (character data) là văn bản không được phân tích: ký tự như < hay & được giữ nguyên, không coi là thẻ, thực thể không được khai triển. Phát biểu đảo vai trò hai kiểu là sai, nói không có khác biệt cũng sai, nên «Tất cả các phương án khác đều đúng» sai."
 },
 "191": {
  "p": "_______ cấp quyền truy cập cơ sở dữ liệu",
  "e": "Người quản trị cơ sở dữ liệu (DBA) chịu trách nhiệm cấp quyền truy cập, điều phối và giám sát việc sử dụng cơ sở dữ liệu, mua sắm tài nguyên phần cứng/phần mềm, xử lý sự cố, sao lưu và bảo mật. Người thiết kế cơ sở dữ liệu lo xác định cấu trúc dữ liệu, còn người dùng cuối chỉ truy vấn/cập nhật dữ liệu, nên «Tất cả các phương án khác đều đúng» sai."
 },
 "192": {
  "p": "Chọn (các) phương án đúng.",
  "e": "Cả ba phát biểu về NULL đều đúng: NULL biểu diễn giá trị chưa biết, không áp dụng được, hoặc bị giữ kín; so sánh với NULL (ví dụ x = NULL, x > NULL) cho UNKNOWN; phép toán số học có toán hạng NULL (như x + NULL) cho NULL. Vì vậy «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "193": {
  "p": "Chọn phát biểu đúng",
  "e": "Trigger theo mô hình sự kiện – điều kiện – hành động (ECA): khi sự kiện xảy ra, trigger được kích hoạt và kiểm tra điều kiện (WHEN); chỉ khi điều kiện thỏa mãn thì hành động mới được thực thi. Hành động không chạy khi điều kiện sai, và sự kiện kích hoạt hỗ trợ cả INSERT, DELETE, UPDATE. Hai phát biểu kia sai nên «Tất cả các phương án khác đều đúng» cũng sai."
 },
 "194": {
  "p": "Bốn tính chất của giao dịch là",
  "e": "Bốn tính chất ACID của giao dịch là tính nguyên tố (Atomicity), tính nhất quán (Consistency), tính cô lập (Isolation) và tính bền vững (Durability). Read uncommitted, Read committed, Repeatable read, Serializable là bốn mức cô lập trong SQL chứ không phải tính chất giao dịch. Tính đồng thời (Concurrency) không thuộc ACID. Đã có phương án đúng nên «Tất cả các phương án khác đều sai» không đúng."
 },
 "195": {
  "p": "Chọn câu lệnh đúng để cấp quyền INSERT v",
  "e": "Câu lệnh GRANT hợp lệ có dạng GRANT danh_sách_quyền ON đối_tượng TO danh_sách_người_dùng [WITH GRANT OPTION]. Chỉ GRANT SELECT, INSERT ON Movies TO tom, jerry WITH GRANT OPTION đúng cú pháp; mệnh đề WITH GRANT OPTION cho phép tom và jerry cấp tiếp các quyền này. Thiếu mệnh đề TO là sai; CASCADE chỉ dùng trong REVOKE; cấp cho mọi người phải dùng PUBLIC chứ không phải ALL."
 },
 "196": {
  "p": "Khi khai báo ràng buộc khóa ngoại cho qu",
  "e": "Khóa ngoại chỉ được tham chiếu tới (các) thuộc tính có giá trị duy nhất trong quan hệ được tham chiếu, tức là thuộc tính đó phải được khai báo PRIMARY KEY hoặc UNIQUE. FOREIGN KEY là khai báo ở phía quan hệ tham chiếu, không phải phía được tham chiếu; INDEX KEY không phải ràng buộc SQL. Do đó «Tất cả các phương án khác đều đúng» sai."
 },
 "197": {
  "p": "Chọn phát biểu sai",
  "e": "Câu hỏi tìm phát biểu sai. Ba phát biểu về cơ sở dữ liệu đều đúng: cơ sở dữ liệu là tập hợp thông tin tồn tại trong thời gian dài, là tập dữ liệu được quản lý bởi DBMS, và được DBMS tạo lập, duy trì. Vì ba phát biểu đó đúng nên khẳng định «Tất cả các phương án khác đều sai» là phát biểu sai, và đó là đáp án."
 },
 "198": {
  "p": "Chọn phát biểu đúng",
  "e": "Cả ba phát biểu đều đúng: có thể tạo ràng buộc trên một thuộc tính đơn lẻ (CHECK hoặc NOT NULL theo thuộc tính); có thể tạo ràng buộc trên bộ xét như một tổng thể (CHECK theo bộ, nhắc tới nhiều thuộc tính); và mọi ràng buộc đều có tên, nếu không đặt bằng CONSTRAINT tên thì DBMS tự sinh tên. Vì vậy «Tất cả các phương án khác đều đúng» là đáp án."
 },
 "199": {
  "p": "Cho các quan hệ Movies(title, year, leng",
  "e": "Khung nhìn cụ thể hóa MovieProd chỉ được tính từ Movies và MovieExec (kết nối producer# = cert#). Chèn hoặc xóa một bộ của Movies có thể thêm hoặc bớt một bộ (title, year, name) trong khung nhìn, nên khung nhìn phải được cập nhật. Studio không xuất hiện trong định nghĩa khung nhìn nên chèn hay xóa bộ trong Studio không ảnh hưởng gì; do đó «Tất cả các phương án khác đều sai» cũng sai."
 },
 "200": {
  "p": "Mô hình dữ liệu là một ký pháp để mô tả ",
  "e": "Theo giáo trình, mô tả của một mô hình dữ liệu gồm 3 phần: cấu trúc của dữ liệu (ví dụ bảng, bộ, thuộc tính), các thao tác trên dữ liệu (truy vấn và sửa đổi) và các ràng buộc trên dữ liệu (những giới hạn mà dữ liệu phải thỏa mãn, ví dụ khóa)."
 },
 "201": {
  "p": "DBMS là viết tắt của cụm từ nào?",
  "e": "DBMS là viết tắt của Database Management System, tức hệ quản trị cơ sở dữ liệu: phần mềm cho phép tạo lập, lưu trữ, truy vấn, cập nhật và bảo vệ cơ sở dữ liệu. Các cụm như Database Managing Systems, Database Manage System hay Database Managable System không phải tên chuẩn (và một số còn sai ngữ pháp)."
 },
 "202": {
  "p": "Xét dòng sau:\nMOVIES (Id, Name, Descript",
  "e": "MOVIES (Id, Name, Description) gồm tên quan hệ và danh sách thuộc tính, đó chính là lược đồ quan hệ. Lược đồ chỉ mô tả cấu trúc, không chứa dữ liệu. Quan hệ hoặc thể hiện quan hệ là tập các bộ cụ thể (các hàng dữ liệu) tại một thời điểm, mà dòng này không cho bộ nào."
 },
 "203": {
  "p": "Xét dữ liệu sau của bảng R:\nA B C\n-----\n",
  "e": "Theo ngân hàng đề, R vẫn được coi là một quan hệ theo nghĩa túi (bag): trong SQL và trong đại số quan hệ trên túi, bảng được phép chứa các bộ trùng nhau như hai bộ (1,1,2). Vì vậy phát biểu «R không phải là một quan hệ» bị xem là sai.\nLưu ý: nếu dùng định nghĩa chặt (quan hệ là tập hợp) thì bảng có bộ trùng không phải là quan hệ. Ngược lại, nếu chấp nhận R là túi thì hai hàng (1,1,2) giống hệt nhau khiến không tập thuộc tính nào làm khóa được, nên «R không có khóa» cũng có thể coi là đúng — nhưng ngân hàng đề chỉ chọn «R là một quan hệ»."
 },
 "204": {
  "p": "Trong mô hình dữ liệu quan hệ, một bộ là",
  "e": "Trong mô hình quan hệ, mỗi bộ (tuple) tương ứng với một hàng của bảng, chứa một giá trị cho mỗi thuộc tính của quan hệ; khi lưu trữ, nó tương ứng với một bản ghi. Vì vậy phát biểu này đúng."
 },
 "205": {
  "p": "Mô hình dữ liệu quan hệ được đề xuất lần",
  "e": "Mô hình dữ liệu quan hệ được E. F. Codd đề xuất năm 1970 trong bài báo «A Relational Model of Data for Large Shared Data Banks». Các mốc 1940, 1950, 1960 đều quá sớm; thập niên 1960 là thời kỳ của các mô hình mạng và phân cấp."
 },
 "206": {
  "p": "Mô hình dữ liệu nào lâu đời nhất?",
  "e": "Theo ngân hàng đề, mô hình mạng là mô hình lâu đời nhất: hệ IDS của Charles Bachman (General Electric, đầu thập niên 1960), được coi là một trong những DBMS đầu tiên, dùng mô hình mạng; mô hình phân cấp (IMS của IBM) ra đời muộn hơn một chút, còn mô hình quan hệ mãi đến năm 1970 mới được đề xuất. Mô hình tệp phẳng chỉ là cách lưu trữ tệp đơn giản, không được tính là mô hình của hệ cơ sở dữ liệu."
 },
 "207": {
  "p": "Có bao nhiêu mô hình dữ liệu được đề cập",
  "e": "Câu này phụ thuộc vào bài giảng của môn: theo ngân hàng đề, môn học đề cập 6 mô hình dữ liệu. Danh sách thường được trình bày gồm các mô hình cũ (phân cấp, mạng), mô hình quan hệ, mô hình thực thể – liên kết, mô hình hướng đối tượng/quan hệ – đối tượng và mô hình bán cấu trúc (XML). Nên đối chiếu với slide bài giảng để nhớ đúng danh sách."
 },
 "208": {
  "p": "Tệp XML là dữ liệu bán cấu trúc",
  "e": "XML là ví dụ điển hình của dữ liệu bán cấu trúc: cấu trúc được mô tả ngay trong dữ liệu bằng các thẻ, tổ chức dạng cây (phần tử lồng nhau), và không bắt buộc có lược đồ cố định; các phần tử cùng loại có thể có thành phần con khác nhau. Vì vậy phát biểu này đúng."
 },
 "209": {
  "p": "Quan hệ là một danh sách các bộ",
  "e": "Quan hệ là một tập hợp các bộ chứ không phải danh sách: thứ tự các bộ không có ý nghĩa, liệt kê các bộ theo thứ tự nào cũng vẫn là cùng một quan hệ, và (theo nghĩa tập) không có bộ trùng lặp. Danh sách thì có thứ tự và cho phép phần tử lặp, nên phát biểu này sai."
 },
 "210": {
  "p": "Quan hệ là một tập hợp các bộ",
  "e": "Theo định nghĩa của mô hình quan hệ, một quan hệ (thể hiện quan hệ) là một tập hợp các bộ có cùng lược đồ. Vì là tập hợp nên thứ tự các bộ không quan trọng và không có bộ trùng lặp. Vì vậy phát biểu này đúng."
 },
 "211": {
  "p": "Một thực thể yếu:",
  "e": "Thực thể yếu không có thuộc tính khóa riêng đủ để xác định nó (chỉ có thể có khóa bộ phận/phân biệt), nên phải dựa vào thực thể chủ (owner) thông qua mối liên kết xác định. Vì mỗi thực thể yếu phải gắn với một thực thể chủ, nó tham gia toàn phần vào mối liên kết xác định đó. Cả hai ý (tham gia toàn phần vào mối liên kết xác định, và không có thuộc tính khóa riêng) đều đúng, nên phương án gộp cả hai là đáp án và «Tất cả các phương án trên đều sai» là sai."
 },
 "212": {
  "p": "Cho quan hệ R(XYZT) với các phụ thuộc hà",
  "e": "Tìm khóa: X và Y không xuất hiện ở vế phải phụ thuộc hàm nào nên mọi khóa phải chứa XY.\n- {XY}+: XY -> Z được XYZ; XYZ -> T được XYZT = R. Vậy XY là khóa (duy nhất).\nKiểm tra BCNF: mọi phụ thuộc hàm không tầm thường phải có vế trái là siêu khóa.\n- XZ -> T: {XZ}+ = {X, Z, T}, không chứa Y nên XZ không phải siêu khóa.\nVì vậy R vi phạm BCNF (XY -> Z, XYT -> Z, XYZ -> T đều có vế trái chứa khóa XY nên không vi phạm)."
 },
 "213": {
  "p": "Cho lược đồ quan hệ R(XYZT) và tập phụ t",
  "e": "Tìm khóa: X và T không xuất hiện ở vế phải nên khóa phải chứa XT; {XT}+ = {X, T, Z, Y} = R, nên khóa duy nhất là XT. Thuộc tính khóa: X, T; không khóa: Y, Z.\n2NF cấm thuộc tính không khóa phụ thuộc vào một phần của khóa.\n- X -> Z: Z (không khóa) phụ thuộc vào X, một phần của khóa XT, vi phạm.\n- T -> Y: Y (không khóa) phụ thuộc vào T, một phần của khóa, vi phạm.\nCả hai phụ thuộc hàm đều gây vi phạm 2NF."
 },
 "214": {
  "p": "Mô hình ER nhằm mục đích",
  "e": "Mô hình ER là mô hình khái niệm, mức cao, được thiết kế để gần với cách người dùng nhận thức thế giới thực (thực thể, thuộc tính, mối liên kết), giúp trao đổi với người dùng khi thiết kế. Nó không thay thế thiết kế quan hệ (sơ đồ ER sau đó được chuyển sang lược đồ quan hệ), không mô tả việc xử lý truy vấn và không mô tả dữ liệu ở mức thấp (mức vật lý)."
 },
 "215": {
  "p": "Để áp dụng phép chọn trên túi:",
  "e": "Phép chọn trên túi xét điều kiện cho từng bộ một cách độc lập: mỗi bản sao của bộ thỏa điều kiện đều được giữ lại, nên bộ xuất hiện n lần mà thỏa điều kiện sẽ xuất hiện n lần trong kết quả, và không loại trùng. Điều kiện chọn áp dụng lên cả bộ chứ không lên từng thuộc tính riêng rẽ. Do đó «Tất cả các phương án khác đều đúng» và «Tất cả các phương án khác đều sai» đều không đúng."
 },
 "216": {
  "p": "(FALSE AND NULL) trả về:",
  "e": "Trong logic ba giá trị của SQL, so sánh với NULL cho UNKNOWN; coi TRUE = 1, UNKNOWN = 1/2, FALSE = 0, phép AND lấy giá trị nhỏ nhất: min(0, 1/2) = 0, tức FALSE. Trực quan: chỉ cần một vế sai thì AND đã sai, bất kể vế còn lại. Vì vậy kết quả không phải NULL hay TRUE."
 },
 "217": {
  "p": "Cho quan hệ Employee(SSN,FNAME,LNAME,SAL",
  "e": "SALARY IN (SELECT MIN(SALARY) FROM Employee) giữ lại đúng (các) nhân viên có lương bằng mức thấp nhất. Điều kiện SALARY >= ALL (SELECT MIN(SALARY) ...) đúng với mọi nhân viên (ai cũng có lương ≥ mức tối thiểu), nên trả về toàn bộ bảng. Viết SALARY < MAX (SELECT ...) sai cú pháp vì MAX không dùng như toán tử trước truy vấn con. Đã có truy vấn đúng nên «Tất cả các phương án khác đều sai» không đúng."
 },
 "218": {
  "p": "Giả sử các quan hệ R(A,B) và S(B,C,D) nh",
  "e": "Kết nối ngoài đầy đủ R và S trên B:\n- Khớp B = 4: (3, 4, 5, 1); khớp B = 6: (5, 6, 7, 2).\n- Bộ treo của R: (1, 2) không khớp, thêm (1, 2, NULL, NULL).\n- Bộ treo của S: (8, 9, 3) không khớp, thêm (NULL, 8, 9, 3).\nTổng cộng 2 + 1 + 1 = 4 bộ (đã kiểm tra bằng FULL OUTER JOIN trên sqlite). 3 bộ là bỏ sót một bộ treo; 5 hay 6 bộ là đếm thừa."
 },
 "219": {
  "p": "Cần dùng bao nhiêu tính chất để đánh giá",
  "e": "Chất lượng (tính đúng đắn) của một giao dịch được đánh giá qua 4 tính chất ACID: tính nguyên tố (Atomicity), tính nhất quán (Consistency), tính cô lập (Isolation) và tính bền vững (Durability)."
 },
 "220": {
  "p": "Xét luật phân phối đúng với quan hệ tập ",
  "e": "Luật này không còn đúng với túi. Phản ví dụ: R = {t}, S = {t}, T = {t}.\n- Vế trái: R ∪ S = {t, t} (hợp túi cộng số lần xuất hiện); trừ T còn {t}.\n- Vế phải: R − T = ∅, S − T = ∅, hợp lại là ∅.\nHai vế khác nhau (một bản sao t so với rỗng), nên luật phân phối của phép trừ trên phép hợp chỉ đúng với tập hợp."
 },
 "221": {
  "p": "Từ khóa SQL nào có thể được dùng để trả ",
  "e": "UNION ALL ghép các hàng của hai truy vấn (có thể lấy từ hai bảng không liên quan, miễn số cột và kiểu dữ liệu tương thích) thành một tập kết quả duy nhất, giữ cả các hàng trùng. DISTINCT chỉ loại trùng trong một truy vấn, không kết hợp hai bảng; DISTINCT ALL và COMBINED không phải từ khóa SQL hợp lệ cho việc này."
 },
 "222": {
  "p": "Trong quá trình thiết kế cơ sở dữ liệu, ",
  "e": "Ở giai đoạn thiết kế, yêu cầu dữ liệu được biểu diễn bằng các mô hình khái niệm (mức cao) như sơ đồ thực thể – liên kết ERD (b) và sơ đồ lớp UML (c). Thiết kế lược đồ (a) và thiết kế bảng (d) là kết quả của bước sau, khi chuyển mô hình khái niệm sang lược đồ quan hệ cụ thể, nên các tổ hợp chứa (a) hoặc (d) không đúng."
 },
 "223": {
  "p": "Mọi hàng và giá trị phải thỏa mãn tất cả",
  "e": "Tính nhất quán (Consistency) yêu cầu giao dịch đưa cơ sở dữ liệu từ một trạng thái nhất quán sang một trạng thái nhất quán khác, tức sau khi giao dịch hoàn tất mọi hàng và giá trị phải thỏa mãn tất cả ràng buộc. Tính nguyên tố nói về «tất cả hoặc không có gì», tính cô lập nói về việc các giao dịch đồng thời không ảnh hưởng lẫn nhau, tính bền vững nói về việc thay đổi đã commit không bị mất."
 },
 "224": {
  "p": "Trong mô hình dữ liệu quan hệ, một thuộc",
  "e": "Trong mô hình quan hệ, thuộc tính là tên các cột của quan hệ (bảng); mỗi cột ứng với một thuộc tính và chứa các giá trị thuộc miền (domain) của thuộc tính đó. Vì vậy phát biểu này đúng."
 }
};
