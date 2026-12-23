// Giải thích đáp án môn Cơ sở an toàn thông tin, theo số câu. p = đầu câu hỏi (kiểm tra khớp), e = lời giải thích.
window.EXPLAIN_DATA = window.EXPLAIN_DATA || {};
window.EXPLAIN_DATA.csattt = {
 "1": {
  "p": "Chính sách an toàn thông tin không bao g",
  "e": "Slide chia chính sách an toàn thông tin thành ba mức: vật lý (Physical), tổ chức (Organizational) và logic (Logical). Không có mức người dùng riêng (User security policy), nên đây là mục không thuộc phân loại. Các quy định dành cho người dùng, ví dụ cách sử dụng tài nguyên hay quyền truy nhập, được đưa vào chính sách mức tổ chức và mức logic."
 },
 "2": {
  "p": "Các lỗ hổng an ninh trong hệ điều hành m",
  "e": "Slide liệt kê “các lỗ hổng an ninh trong hệ điều hành máy chủ” là đe dọa của vùng mạng LAN, cùng với lỗ hổng trong phần mềm ứng dụng máy chủ. Vùng máy trạm nói về hệ điều hành máy trạm, còn vùng WAN nổi bật với nghe trộm và DoS/DDoS. Dễ nhầm nhất là vùng hệ thống/ứng dụng: vùng này được nêu với lỗ hổng trong việc quản lý các phần mềm ứng dụng của hệ điều hành máy chủ."
 },
 "3": {
  "p": "Các bước thực thi quản lý an toàn thông ",
  "e": "Slide chương 1 nêu bốn bước thực thi quản lý an toàn thông tin: lập kế hoạch (Plan), thực thi kế hoạch (Implement), giám sát kết quả thực hiện (Monitor) và thực hiện các kiểm soát (Control). Các tổ hợp dùng Check hoặc bỏ Monitor, Control đều lệch với danh sách này. Lưu ý: slide chương 6 còn giới thiệu chu trình Plan-Do-Check-Act (PDCA), nên cần nhớ câu này hỏi theo cách trình bày ở chương 1."
 },
 "4": {
  "p": "Đảm bảo thông tin (Information assurance",
  "e": "Đảm bảo thông tin nhằm giữ cho thông tin không bị mất khi xảy ra sự cố như thiên tai, hỏng hóc hệ thống, trộm cắp, phá hoại. Vì vậy slide nêu kỹ thuật thường dùng là tạo dự phòng ngoại vi (offsite backup), tức bản sao đặt ở nơi khác. Dự phòng cục bộ có thể mất cùng hệ thống gốc, còn đĩa cứng hay băng từ chỉ là phương tiện lưu trữ, không quyết định bản sao có nằm ngoài khu vực sự cố hay không."
 },
 "5": {
  "p": "Việc thực thi quản lý ATTT cần được thực",
  "e": "Quản lý an toàn thông tin phải lặp lại vì các điều kiện bên trong và bên ngoài hệ thống thay đổi theo thời gian, khiến biện pháp từng phù hợp có thể không còn hiệu quả. Đây là lý do tổng quát nhất. Trình độ tin tặc, phần mềm độc hại gia tăng hay phần mềm được nâng cấp chỉ là từng biểu hiện riêng. Lưu ý: slide chương 6 nêu công nghệ thay đổi nhanh và trình độ tin tặc nâng lên, nên cần chọn ý bao quát."
 },
 "6": {
  "p": "Đâu không phải là một trong các bảy vùng",
  "e": "Bảy vùng trong hạ tầng CNTT gồm: người dùng, máy trạm, mạng LAN, LAN-to-WAN, WAN, truy nhập từ xa và hệ thống/ứng dụng. Không có vùng nào tên là vùng phần mềm; các nguy cơ liên quan đến phần mềm được slide nêu ở nhiều vùng khác nhau như máy trạm, mạng LAN và hệ thống/ứng dụng. Vùng WAN, vùng máy trạm và vùng người dùng đều nằm trong danh sách này."
 },
 "7": {
  "p": "Hệ thống thông tin là:",
  "e": "Theo slide, hệ thống thông tin là hệ thống tích hợp các thành phần để thu thập, lưu trữ, xử lý thông tin và chuyển giao thông tin, tri thức, sản phẩm số. Từ khóa là “tích hợp các thành phần”, không giới hạn loại thành phần. Các mô tả chỉ nói đến phần cứng, chỉ phần mềm, hoặc chỉ hai loại này đều thu hẹp khái niệm, vì còn có cơ sở dữ liệu, mạng và thủ tục."
 },
 "8": {
  "p": "Tại sao cần phải đảm bảo an toàn cho thô",
  "e": "Slide đưa ra hai lý do gắn với nhau: chúng ta sống trong thế giới kết nối, nơi mọi thiết bị đều nối Internet, và ngày càng có nhiều nguy cơ, đe dọa mất an toàn. Phương án nêu cả thiết bị kết nối lẫn nguy cơ, đe dọa là đầy đủ nhất. Chỉ nói đến phần mềm độc hại, chỉ số thiết bị kết nối hay chỉ tấn công mạng đều mới phản ánh một phần lý do."
 },
 "9": {
  "p": "Người sử dụng hệ thống thông tin điều hà",
  "e": "Trong mô hình tháp bốn loại hệ thống thông tin, hệ thống thông tin điều hành (Executive Information Systems) nằm ở đỉnh và phục vụ các giám đốc điều hành (Executives). Ba nhóm còn lại dùng loại khác: nhân viên dùng hệ thống xử lý giao dịch, quản lý bộ phận dùng hệ thống thông tin quản lý, quản lý cao cấp dùng hệ thống trợ giúp ra quyết định."
 },
 "10": {
  "p": "An toàn thông tin (Information Security)",
  "e": "Slide định nghĩa an toàn thông tin là bảo vệ chống truy nhập, sử dụng, tiết lộ, sửa đổi hoặc phá hủy thông tin một cách trái phép. Mô tả có “vận chuyển” bị sai vì thay mất hành vi truy nhập (access), vốn là hành vi đầu tiên trong định nghĩa. Phòng chống đánh cắp thông tin hay phòng chống tấn công mạng chỉ là một phần của an toàn thông tin nên quá hẹp."
 },
 "11": {
  "p": "Tính toàn vẹn liên quan đến ... và ... c",
  "e": "Theo slide, tính toàn vẹn liên quan đến tính hợp lệ (validity) và chính xác (accuracy) của dữ liệu. Các phương án khác sai ở thuật ngữ: “legalization” nghĩa là hợp pháp hóa, thuộc khía cạnh pháp lý chứ không phải tính hợp lệ của dữ liệu. Còn “rigorous” là tính từ chỉ sự chặt chẽ, nghiêm ngặt, không phải độ chính xác của dữ liệu."
 },
 "12": {
  "p": "Người sử dụng hệ thống trợ giúp ra quyết",
  "e": "Theo mô hình tháp trong slide, hệ thống trợ giúp ra quyết định (Decision Support Systems) phục vụ các quản lý cao cấp (Senior Managers). Quản lý bộ phận dùng hệ thống thông tin quản lý, giám đốc điều hành dùng hệ thống thông tin điều hành, còn nhân viên dùng hệ thống xử lý giao dịch. Một số tài liệu khác gán loại hệ thống này cho quản lý cấp trung, nhưng khi làm bài nên theo cách phân loại của môn học."
 },
 "13": {
  "p": "Quản lý các bản vá và cập nhật phần mềm ",
  "e": "Slide xếp lớp quản lý các bản vá và cập nhật phần mềm vào lớp an ninh hệ thống (System Integrity), cùng với tăng cường an ninh hệ thống, quản trị tài khoản và chống phần mềm độc hại. Lớp an ninh mạng gồm tường lửa, VPN và an ninh từng thành phần mạng; lớp an ninh cơ quan/tổ chức gồm bảo vệ vật lý, chính sách và thủ tục. “An ninh hệ điều hành và phần mềm” không phải tên một lớp trong mô hình này."
 },
 "14": {
  "p": "Các phần của hệ thống thông tin dựa trên",
  "e": "Slide nêu năm thành phần của hệ thống thông tin dựa trên máy tính: phần cứng, phần mềm, cơ sở dữ liệu, mạng và tập các lệnh kết hợp (Procedures). Bảo vệ (Security) là yêu cầu cần đảm bảo, không phải thành phần cấu tạo. Người dùng (Actor) không có trong danh sách này, còn VPN chỉ là một kỹ thuật kết nối an toàn, không thay thế được thành phần mạng nói chung."
 },
 "15": {
  "p": "Các kỹ thuật và công cụ thường được sử d",
  "e": "Theo slide, an ninh mạng dùng tường lửa, proxy để lọc gói tin và điều khiển truy nhập, mạng riêng ảo, các kỹ thuật bảo mật thông tin truyền như SSL/TLS, PGP, cùng hệ thống phát hiện, ngăn chặn xâm nhập và giám sát mạng. Vì vậy phương án gộp điều khiển truy nhập, tường lửa, proxy với các giao thức và ứng dụng dựa trên mật mã là đầy đủ nhất. Các phương án còn lại chỉ nêu một vài công cụ riêng lẻ."
 },
 "16": {
  "p": "Trong các vùng hạ tầng CNTT, vùng nào có",
  "e": "Vùng người dùng có nhiều mối đe dọa nhất vì phụ thuộc vào con người, yếu tố khó kiểm soát bằng kỹ thuật. Người dùng có thể thiếu ý thức, coi nhẹ hoặc vi phạm chính sách, đưa USB cá nhân vào hệ thống, thậm chí phá hoại hay chiếm đoạt thông tin. Vùng máy trạm, LAN và LAN-to-WAN chủ yếu chịu các nguy cơ kỹ thuật như lỗ hổng phần mềm hay rà quét cổng, có thể giảm bằng cấu hình và cập nhật."
 },
 "17": {
  "p": "Các đe dọa với vùng người dùng bao gồm:",
  "e": "Cả ba nguy cơ thiếu ý thức an ninh, coi nhẹ hoặc vi phạm chính sách, và đưa CD/DVD/USB chứa file cá nhân vào hệ thống đều xuất phát từ hành vi con người, được slide xếp vào vùng người dùng. Các phương án khác bị lẫn nguy cơ của vùng khác. Truy nhập trái phép vào máy trạm thuộc vùng máy trạm, rà quét cổng dịch vụ thuộc vùng LAN-to-WAN, còn người dùng giả mạo trong mạng WLAN thuộc vùng LAN."
 },
 "18": {
  "p": "Tính bí mật của thông tin có thể được đả",
  "e": "Tính bí mật yêu cầu chỉ người có thẩm quyền mới được truy nhập thông tin. Có thể đạt được bằng nhiều cách: bảo vệ vật lý để ngăn tiếp cận thiết bị lưu trữ, dùng kênh VPN khi truyền, hoặc mã hóa nội dung. Phương án gộp cả ba biện pháp là đầy đủ nhất, còn các phương án chỉ nêu VPN, chỉ mã hóa hay chỉ bảo vệ vật lý đều đúng nhưng thiếu."
 },
 "19": {
  "p": "Các đe dọa với vùng máy trạm bao gồm:",
  "e": "Slide xếp vào vùng máy trạm các đe dọa: truy nhập trái phép vào máy trạm, người dùng đưa CD/DVD/USB với file cá nhân vào hệ thống và tải ảnh, âm nhạc, video. Phương án nêu coi nhẹ chính sách và thiếu ý thức là đặc trưng của vùng người dùng. Thăm dò, rà quét cổng dịch vụ thuộc vùng LAN-to-WAN, còn người dùng giả mạo trong mạng WLAN thuộc vùng LAN."
 },
 "20": {
  "p": "An toàn thông tin gồm hai lĩnh vực chính",
  "e": "Theo slide, an toàn thông tin gồm hai lĩnh vực chính. An toàn công nghệ thông tin (IT Security) bảo vệ các hệ thống công nghệ khỏi tấn công mạng, còn đảm bảo thông tin (Information Assurance) giữ cho thông tin không bị mất khi có sự cố. An toàn máy tính chỉ là tên gọi khác của an toàn công nghệ thông tin, còn an ninh mạng là một thành phần của an toàn thông tin, nên các cặp còn lại không đúng cách phân chia này."
 },
 "21": {
  "p": "Công thức tính tỉ lệ tính sẵn dùng:",
  "e": "Tỷ lệ phục vụ A là phần thời gian hệ thống cung cấp được dịch vụ trên tổng thời gian, tức A = Uptime/(Uptime + Downtime). Tổng thời gian chỉ gồm lúc hoạt động (Uptime) và lúc ngừng (Downtime). Loadtime không xuất hiện trong công thức, nên mọi biểu thức chứa đại lượng này đều sai. Ví dụ chạy 99 giờ và ngừng 1 giờ thì A = 99/100 = 99%."
 },
 "22": {
  "p": "Trong các vùng hạ tầng CNTT, vùng nào dễ",
  "e": "Slide nêu tấn công vét cạn (brute force) vào tên người dùng và mật khẩu là đe dọa của vùng truy nhập từ xa. Lý do là vùng này mở cổng đăng nhập ra Internet, kẻ tấn công ở bất kỳ đâu cũng có thể thử liên tục. Vùng người dùng thiên về nguy cơ do ý thức con người, vùng LAN-to-WAN về rà quét cổng, còn vùng hệ thống/ứng dụng về quản lý máy chủ và mất dữ liệu."
 },
 "23": {
  "p": "Trong các vùng hạ tầng CNTT, vùng nào có",
  "e": "Lỗ hổng trong quản lý các phần mềm ứng dụng của hệ điều hành máy chủ được slide liệt kê ở vùng hệ thống/ứng dụng, nơi đặt các máy chủ và trung tâm dữ liệu. Vùng LAN-to-WAN gắn với lỗ hổng ở bộ định tuyến, tường lửa; vùng máy trạm gắn với phần mềm trên máy trạm; vùng truy nhập từ xa gắn với tấn công vào đăng nhập và rò rỉ dữ liệu."
 },
 "24": {
  "p": "Người sử dụng hệ thống thông tin quản lý",
  "e": "Hệ thống thông tin quản lý (Management Information Systems) phục vụ các quản lý bộ phận (Middle Managers), giúp họ theo dõi và điều hành hoạt động của bộ phận mình. Theo mô hình tháp trong slide, giám đốc điều hành dùng hệ thống thông tin điều hành, quản lý cao cấp dùng hệ thống trợ giúp ra quyết định, còn nhân viên dùng hệ thống xử lý giao dịch."
 },
 "25": {
  "p": "Một thông điệp có nội dung nhạy cảm truy",
  "e": "Theo ngân hàng đề, thông điệp bị sửa đổi trái phép là vi phạm tính toàn vẹn; đồng thời nội dung nhạy cảm đã bị bên không có thẩm quyền tiếp cận nên tính bí mật cũng bị vi phạm. Tính sẵn dùng không bị ảnh hưởng vì đề không nói người dùng mất khả năng truy nhập. Lưu ý: bản thân việc sửa đổi chỉ chứng tỏ mất toàn vẹn, còn mất bí mật là suy ra từ giả định kẻ sửa đã đọc được nội dung."
 },
 "26": {
  "p": "Các yêu cầu cơ bản trong đảm bảo an toàn",
  "e": "Slide nêu ba yêu cầu cơ bản: bí mật (Confidentiality), toàn vẹn (Integrity) và sẵn dùng (Availability). Không chối bỏ không nằm trong bộ ba này. Hai phương án dùng chữ “bảo mật” không khớp thuật ngữ của môn học: bảo mật thường được hiểu rộng là security, còn thuộc tính cần nêu là bí mật. Lưu ý một số tài liệu khác vẫn dịch bộ ba CIA là bảo mật, toàn vẹn, khả dụng, nên câu này phân biệt chủ yếu ở cách dùng từ."
 },
 "27": {
  "p": "An toàn hệ thống thông tin là:",
  "e": "Slide định nghĩa an toàn hệ thống thông tin là việc đảm bảo các thuộc tính an ninh, an toàn của hệ thống thông tin, gồm bí mật, toàn vẹn và sẵn dùng. Chống đánh cắp thông tin chỉ liên quan đến tính bí mật, còn hoạt động trơn tru, ổn định chỉ gần với tính sẵn dùng. Đảm bảo hệ thống không bị tấn công là điều không thể cam kết và cũng không phải định nghĩa."
 },
 "28": {
  "p": "Nguyên tắc cơ bản cho đảm bảo an toàn th",
  "e": "Slide nêu nguyên tắc phòng vệ nhiều lớp có chiều sâu (Defence in Depth): kết hợp nhiều lớp bảo vệ, vì một lớp hay một công cụ riêng rẽ thường không đảm bảo an toàn. Mua nhiều thiết bị hay đầu tư chuyên gia chỉ là nguồn lực, không phải nguyên tắc. Slide có nói đến cân bằng, nhưng là giữa độ an toàn, tính hữu dụng và chi phí, không phải với tính năng."
 },
 "29": {
  "p": "Một trong các nội dung quan trọng nhất c",
  "e": "Slide đặt quản lý rủi ro, gồm nhận dạng và đánh giá, là nội dung mở đầu của quản lý an toàn thông tin, bên cạnh việc thực thi quản lý. Kết quả đánh giá rủi ro cho biết tài sản nào cần bảo vệ và chọn biện pháp nào với chi phí phù hợp. Quản lý hệ điều hành, ứng dụng hay hệ thống là công việc vận hành kỹ thuật, không phải nội dung cốt lõi của quản lý an toàn thông tin."
 },
 "30": {
  "p": "Các thành phần của an toàn thông tin gồm",
  "e": "Slide liệt kê bốn thành phần: an toàn máy tính và dữ liệu, an ninh mạng, quản lý an toàn thông tin và chính sách an toàn thông tin. Phương án tách an toàn máy tính với an toàn dữ liệu thì bỏ mất chính sách. Phương án chỉ ghi “an toàn máy tính” thì thiếu phần dữ liệu, còn quản lý rủi ro chỉ là một nội dung bên trong quản lý an toàn thông tin."
 },
 "31": {
  "p": "Người sử dụng hệ thống xử lý giao dịch t",
  "e": "Hệ thống xử lý giao dịch (Transactional Processing Systems) nằm ở đáy mô hình tháp, xử lý nghiệp vụ hằng ngày nên người sử dụng là các nhân viên (Workers). Các cấp cao hơn dùng loại hệ thống khác: quản lý bộ phận dùng hệ thống thông tin quản lý, quản lý cao cấp dùng hệ thống trợ giúp ra quyết định, giám đốc điều hành dùng hệ thống thông tin điều hành."
 },
 "32": {
  "p": "Mô hình tổng quát đảm bảo an toàn thông ",
  "e": "Mô hình phòng vệ trong slide gồm ba lớp lớn: an ninh cơ quan/tổ chức, an ninh mạng và an ninh hệ thống. Tường lửa chỉ là một biện pháp thuộc lớp an ninh mạng, điều khiển truy cập là một kỹ thuật bảo vệ, nên không ngang hàng với các lớp lớn. An toàn hệ điều hành và ứng dụng chỉ là một phần công việc của lớp an ninh hệ thống, không phải tên lớp."
 },
 "33": {
  "p": "Đâu là 1 lớp phòng vệ an ninh mạng:",
  "e": "Theo slide, lớp an ninh mạng (Network Security) gồm lớp an ninh cho từng thành phần mạng và lớp tường lửa, mạng riêng ảo (VPN). Quản trị tài khoản, phân quyền người dùng và phát hiện, ngăn chặn phần mềm độc hại đều thuộc lớp an ninh hệ thống. Chính sách và thủ tục đảm bảo an toàn thông tin thuộc lớp an ninh cơ quan/tổ chức."
 },
 "34": {
  "p": "Nguy cơ bị tấn công từ chối dịch vụ (DoS",
  "e": "Slide nêu vùng WAN dễ bị tấn công từ chối dịch vụ (DoS) và từ chối dịch vụ phân tán (DDoS), vì đây là môi trường công cộng, mở, ai cũng có thể gửi lưu lượng tới. Vùng LAN gắn với truy nhập trái phép và lỗ hổng máy chủ, vùng máy trạm gắn với mã độc và lỗ hổng máy trạm. Vùng LAN-to-WAN được nêu với rà quét cổng và lỗ hổng thiết bị mạng."
 },
 "35": {
  "p": "Đâu không phải là biện pháp được sử dụng",
  "e": "Theo slide, các kỹ thuật và hệ thống phát hiện, ngăn chặn tấn công, xâm nhập thuộc thành phần an ninh mạng, không thuộc an toàn máy tính và dữ liệu. An toàn máy tính và dữ liệu gồm đảm bảo an toàn hệ điều hành, ứng dụng, dịch vụ, phòng chống phần mềm độc hại và sao lưu dự phòng. Lưu ý: tường lửa, proxy và giám sát mạng xuất hiện trong các phương án khác cũng thuộc an ninh mạng, nên đây là lựa chọn phù hợp nhất."
 },
 "36": {
  "p": "Các lớp phòng vệ điển hình để đảm bảo AT",
  "e": "Slide nêu ba lớp phòng vệ điển hình: an ninh cơ quan/tổ chức (Plant Security), an ninh mạng (Network Security) và an ninh hệ thống (System Integrity). Phương án ghi “System Security” sai tên tiếng Anh của lớp an ninh hệ thống. Mạng riêng ảo chỉ là một biện pháp trong lớp an ninh mạng, còn bảo vệ vật lý chỉ là lớp con của an ninh cơ quan/tổ chức."
 },
 "37": {
  "p": "Trong các vùng hạ tầng CNTT, vùng nào dễ",
  "e": "Vùng WAN dễ bị DoS, DDoS nhất vì dữ liệu và dịch vụ nằm trong môi trường công cộng, mở, kẻ tấn công có thể gửi lưu lượng từ khắp nơi; slide ghi rõ đe dọa này ở vùng WAN. Vùng người dùng thiên về ý thức và hành vi con người. Vùng LAN gắn với truy nhập trái phép, lỗ hổng máy chủ, còn vùng LAN-to-WAN gắn với rà quét cổng và lỗ hổng thiết bị mạng."
 },
 "38": {
  "p": "Các mật khẩu nào sau đây là khó phá nhất",
  "e": "Theo tiêu chí trong slide, mật khẩu tốt dài từ 8 ký tự và trộn nhiều loại ký tự. Chuỗi !$aLtNb83 có 9 ký tự, đủ chữ hoa, chữ thường, số, ký tự đặc biệt và không phải từ có nghĩa. Ngược lại, reception là từ trong từ điển, password83 chỉ là từ quá phổ biến thêm hai chữ số, còn LaT3r tuy trộn ký tự nhưng chỉ dài 5 nên dễ bị vét cạn."
 },
 "39": {
  "p": "Các mối nguy cơ đe dọa thường trực là:",
  "e": "Slide ghi rõ các mối đe dọa và nguy cơ thường trực là tin tặc (hackers) và các phần mềm độc hại (viruses, worms, trojans). Phương án chỉ nêu phần mềm độc hại thì thiếu tin tặc. Mất thông tin là hậu quả chứ không phải tác nhân đe dọa, phần mềm nghe lén chỉ là một dạng mã độc, còn phần cứng không được nêu trong nhóm nguy cơ thường trực."
 },
 "40": {
  "p": "Đâu không phải là một loại hệ thống thôn",
  "e": "Theo đối tượng sử dụng, slide chia hệ thống thông tin thành bốn loại: xử lý giao dịch, thông tin quản lý, trợ giúp ra quyết định và thông tin điều hành. Hệ thống liên lạc mạng không nằm trong mô hình tháp này; truyền thông mạng chỉ là hạ tầng cho hệ thống thông tin hoạt động. Các loại này được phân biệt theo người dùng: nhân viên, quản lý bộ phận, quản lý cao cấp và giám đốc điều hành."
 },
 "41": {
  "p": "Các hệ thống thông tin nào thường được s",
  "e": "Hệ thống thông tin quản lý, hệ thống xử lý giao dịch và hệ thống trợ giúp ra quyết định đều có trong mô hình tháp các hệ thống thông tin của slide. Chúng phục vụ lần lượt quản lý bộ phận, nhân viên và quản lý cao cấp, nên một doanh nghiệp thường dùng đồng thời cả ba. Chỉ chọn một loại sẽ bỏ sót nhu cầu của các cấp còn lại."
 },
 "42": {
  "p": "Các thành phần chính của một hệ thống an",
  "e": "Một hệ thống an ninh mạng cần cả kỹ thuật và quản lý: thiết bị bảo mật như tường lửa, hệ thống phát hiện xâm nhập, cùng quy trình quản lý để cấu hình, giám sát và xử lý sự cố. Tường lửa và máy chủ chưa đủ vì thiếu phần quản lý, và máy chủ là đối tượng cần bảo vệ. Phần mềm diệt virus chỉ là một công cụ, còn máy in, máy fax là thiết bị văn phòng."
 },
 "43": {
  "p": "Lớp nào của mô hình Phòng vệ thực hiện c",
  "e": "Tăng cường an ninh hệ thống (system hardening) là việc cài đặt, cấu hình các thành phần sao cho đáp ứng yêu cầu an toàn, ví dụ tắt dịch vụ không cần thiết hay đổi cấu hình mặc định. Lớp này thuộc nhóm an ninh hệ thống. Lớp chính sách và thủ tục đặt ra quy định, còn lớp quản lý các bản vá lo cập nhật để vá lỗ hổng, không phụ trách cấu hình ban đầu."
 },
 "44": {
  "p": "Một trong các thành phần của hệ thống th",
  "e": "Phần mềm là một trong năm thành phần của hệ thống thông tin dựa trên máy tính theo slide, bên cạnh phần cứng, cơ sở dữ liệu, mạng và thủ tục. Tập tài liệu chỉ là nội dung thông tin hoặc giấy tờ, không phải thành phần trong danh sách. Nhân viên bảo vệ và mạng lưới điện là yếu tố hỗ trợ từ môi trường bên ngoài, không trực tiếp thu thập, lưu trữ hay xử lý thông tin."
 },
 "45": {
  "p": "Các mối đe dọa với vùng mạng LAN là:",
  "e": "Slide xếp truy nhập trái phép vào mạng LAN vật lý và người dùng giả mạo trong mạng WLAN vào nhóm đe dọa của vùng LAN. Dữ liệu truyền dạng rõ, dễ bị nghe trộm và tấn công từ chối dịch vụ là đặc trưng của vùng WAN. Thăm dò, rà quét trái phép các cổng dịch vụ thuộc vùng LAN-to-WAN, nơi mạng nội bộ tiếp giáp mạng bên ngoài."
 },
 "46": {
  "p": "Thế nào là dữ liệu toàn vẹn?",
  "e": "Slide nêu dữ liệu là toàn vẹn nếu thỏa mãn cả ba điều kiện: không bị thay đổi, hợp lệ và chính xác. Vì vậy phải chọn phương án gộp đủ ba điều kiện. Nếu chỉ xét một điều kiện thì chưa đủ, chẳng hạn dữ liệu không bị ai sửa nhưng nhập sai ngay từ đầu thì vẫn không chính xác."
 },
 "47": {
  "p": "Nguy cơ từ virus và phần mềm độc hại là ",
  "e": "Slide liệt kê hiểm họa từ virus, mã độc và các phần mềm độc hại ở vùng máy trạm, vì đây là nơi chương trình được chạy, file được mở và USB được cắm vào. Vùng người dùng nói về ý thức và hành vi con người, vùng LAN về truy nhập trái phép và lỗ hổng máy chủ. Vùng WAN có nhắc đến email đính kèm virus, nhưng đó là đường phát tán, còn nơi bị lây nhiễm là máy trạm."
 },
 "48": {
  "p": "ATTT có mấy thành phần?",
  "e": "Slide liệt kê bốn thành phần của an toàn thông tin: an toàn máy tính và dữ liệu, an ninh mạng, quản lý an toàn thông tin và chính sách an toàn thông tin. Dễ nhầm với con số 3 nếu quên thành phần chính sách, vốn là phần liên kết ba thành phần kia. Con số 2 là số lĩnh vực chính (an toàn công nghệ thông tin và đảm bảo thông tin), không phải số thành phần."
 },
 "49": {
  "p": "Các chính sách an toàn thông tin bao gồm",
  "e": "Slide chia chính sách an toàn thông tin thành ba mức: vật lý, tổ chức và logic. Chính sách an toàn vật lý và chính sách tổ chức khớp trực tiếp với hai mức, còn chính sách bảo mật hệ thống có thể hiểu là mức logic, tức các quy định về tài khoản, quyền truy nhập, cấu hình. Vì cả ba chính sách này đều thuộc phạm vi đó nên chỉ chọn riêng một chính sách sẽ thiếu."
 },
 "50": {
  "p": "Mức độ các chính sách của an toàn thông ",
  "e": "Slide nêu ba mức chính sách an toàn thông tin: mức vật lý (Physical), mức tổ chức (Organizational) và mức logic (Logical). Phần cứng, phần mềm, mạng là các thành phần của hệ thống thông tin, không phải mức chính sách. Quản lý, điều hành, vận hành gợi đến các cấp hoạt động trong tổ chức, không đúng với cách phân mức của môn học."
 },
 "51": {
  "p": "An toàn thông tin (Information Security)",
  "e": "An toàn thông tin là việc bảo vệ chống truy nhập, sử dụng, tiết lộ, sửa đổi hoặc phá hủy thông tin một cách trái phép, nên ý bảo vệ thông tin khỏi truy cập trái phép là sát nhất. Chống virus cho phần mềm hay bảo vệ phần cứng chỉ là biện pháp trong phạm vi hẹp, vì đối tượng trung tâm là thông tin. Nói không cần bảo vệ thông tin là trái với khái niệm."
 },
 "52": {
  "p": "Mối đe dọa lớn nhất đối với vùng người d",
  "e": "Vùng người dùng gắn với yếu tố con người, và thiếu ý thức về an ninh an toàn đứng đầu danh sách đe dọa của vùng này trong slide. Thiếu ý thức kéo theo nhiều hành vi khác như coi nhẹ chính sách, dùng USB cá nhân hay tải nội dung tùy tiện. Virus từ Internet được xếp vào vùng máy trạm, còn phần cứng hỏng và kết nối kém là sự cố kỹ thuật, không đặc trưng cho người dùng."
 },
 "53": {
  "p": "Tại sao cần đảm bảo an toàn cho hệ thống",
  "e": "Hệ thống thông tin ngày nay luôn kết nối mạng và đối mặt với tin tặc, mã độc, nghe trộm, nên cần được bảo vệ để ngăn truy cập trái phép và tấn công mạng. Bảo vệ dữ liệu không quan trọng là lý do vô nghĩa. Giảm chi phí bảo trì hay tăng khả năng sử dụng không phải mục tiêu của an toàn; thực tế biện pháp an toàn còn tốn chi phí và phải cân bằng với tính hữu dụng."
 },
 "54": {
  "p": "3 Lớp chính của mô hình phòng vệ là:",
  "e": "Mô hình phòng vệ trong slide có ba lớp chính: an ninh cơ quan/tổ chức (Plant Security), an ninh mạng (Network Security) và an ninh hệ thống (System Integrity). Dữ liệu, vật lý, chính sách là tên các lớp trong mô hình bảy lớp theo mức truy cập, không phải ba lớp chính. “Mạng cục bộ” và “quy tắc” cũng không phải tên lớp nào trong ba lớp này."
 },
 "55": {
  "p": "Mô hình đảm bảo an toàn thông tin theo m",
  "e": "Mô hình phòng vệ theo mức truy cập gồm 7 lớp bao quanh nhau: chính sách, vật lý, phạm vi (ngoại vi), mạng nội bộ, máy chủ, ứng dụng và dữ liệu ở trong cùng. Muốn chạm đến dữ liệu, kẻ tấn công phải vượt qua lần lượt các lớp bên ngoài. Các con số 4, 6 hay 8 không khớp với danh sách lớp này; cần phân biệt với mô hình chỉ có ba lớp chính."
 },
 "56": {
  "p": "Một trong các kỹ thuật được sử dụng để đ",
  "e": "Mã hóa biến dữ liệu thành dạng không đọc được nếu không có khóa, nên chỉ người có thẩm quyền mới xem được nội dung, đúng với yêu cầu của tính bí mật. Nén dữ liệu chỉ giảm dung lượng và ai cũng giải nén được. Sao lưu phục vụ khôi phục và tính sẵn dùng, còn định dạng lại ổ cứng là xóa, chuẩn bị ổ đĩa chứ không bảo vệ dữ liệu đang dùng."
 },
 "57": {
  "p": "Hai lĩnh vực của ATTT là:",
  "e": "Slide chia an toàn thông tin thành hai lĩnh vực chính: an toàn công nghệ thông tin (IT Security), bảo vệ hệ thống công nghệ khỏi tấn công, và đảm bảo thông tin (Information Assurance), giữ thông tin không bị mất khi có sự cố. Hệ thống thông tin và cơ sở dữ liệu là đối tượng cần bảo vệ. An ninh mạng chỉ là một thành phần của an toàn thông tin, còn kiến trúc mạng là vấn đề thiết kế."
 },
 "58": {
  "p": "Lớp nào của mô hình Phòng vệ thực hiện c",
  "e": "Kiểm soát truy cập vật lý đến thiết bị, ví dụ khóa cửa phòng máy, thẻ ra vào, camera, là nhiệm vụ của lớp bảo vệ vật lý. Lớp này cùng với lớp chính sách và thủ tục thuộc nhóm an ninh cơ quan/tổ chức, nhưng lớp chính sách và thủ tục chỉ đưa ra quy định, quy trình. Lớp quản lý các bản vá xử lý lỗ hổng phần mềm, không liên quan đến truy cập vật lý."
 },
 "59": {
  "p": "Vùng nào tiếp xúc trực tiếp với vùng ngư",
  "e": "Người dùng làm việc với hệ thống thông qua máy tính của mình, nên vùng máy trạm là vùng tiếp xúc trực tiếp với vùng người dùng. Từ máy trạm, yêu cầu mới đi tiếp vào mạng LAN rồi đến vùng hệ thống và ứng dụng. Vùng truy cập từ xa phục vụ kết nối từ bên ngoài qua Internet và người dùng ở xa cũng vẫn phải thao tác trên một máy trạm."
 },
 "60": {
  "p": "Tính toàn vẹn (Integrity) của thông tin ",
  "e": "Tính toàn vẹn nghĩa là thông tin chỉ có thể được sửa đổi bởi những người dùng có thẩm quyền. Vì vậy nói thông tin không thể bị thay đổi bởi bất kỳ ai là sai: thay đổi hợp lệ vẫn được phép, chỉ thay đổi trái phép mới bị ngăn chặn. Nơi lưu trữ trên đĩa cứng không liên quan đến toàn vẹn, còn “trạng thái tốt nhất” là cách nói mơ hồ, không phải thuộc tính an toàn."
 },
 "61": {
  "p": "Hệ thống tích hợp các thành phần nhằm ph",
  "e": "Đây là nguyên văn định nghĩa hệ thống thông tin (Information System) trong slide: hệ thống tích hợp các thành phần để thu thập, lưu trữ, xử lý thông tin và chuyển giao thông tin, tri thức, sản phẩm số. Hệ thống mạng chỉ đảm nhận phần truyền dẫn, còn hệ thống dữ liệu thiên về lưu trữ. Cả hai chỉ thực hiện một phần chức năng nên không bao quát được toàn bộ mô tả."
 },
 "62": {
  "p": "Việc quản lý và giám sát việc thực thi c",
  "e": "Quản lý và giám sát việc thực thi các biện pháp là nội dung của thành phần quản lý an toàn thông tin, với các bước lập kế hoạch, thực thi, giám sát kết quả và thực hiện kiểm soát. Chính sách đưa ra quy định làm căn cứ chứ không trực tiếp giám sát. An ninh mạng và an toàn máy tính, dữ liệu là nơi triển khai các biện pháp kỹ thuật cụ thể."
 },
 "63": {
  "p": "Số vùng trong Hạ tầng CNTT là:",
  "e": "Slide chia hạ tầng CNTT thành 7 vùng: người dùng, máy trạm, mạng LAN, LAN-to-WAN, WAN, truy nhập từ xa và hệ thống/ứng dụng. Khi đếm dễ sót vùng LAN-to-WAN (nơi mạng nội bộ tiếp giáp mạng ngoài) hoặc vùng truy nhập từ xa, dẫn đến các con số nhỏ hơn như 5 hay 6. Con số 4 cũng không khớp với danh sách này."
 },
 "64": {
  "p": "Vùng nào có khả năng tấn công mật khẩu v",
  "e": "Slide nêu tấn công kiểu vét cạn vào tên người dùng và mật khẩu ở vùng truy nhập từ xa, vì vùng này cho phép đăng nhập từ bên ngoài. Vùng WAN được nêu với nghe trộm và DoS/DDoS, vùng người dùng với thiếu ý thức và vi phạm chính sách. Vùng hệ thống và ứng dụng gắn với truy nhập trung tâm dữ liệu, quản lý máy chủ và mất dữ liệu."
 },
 "65": {
  "p": "Các thành phần của an toàn thông tin bao",
  "e": "Các thành phần của an toàn thông tin gồm an toàn máy tính và dữ liệu, an ninh mạng, quản lý an toàn thông tin và chính sách. Do đó cả nhóm “an toàn máy tính, an ninh mạng, quản lý ATTT” lẫn “các chính sách và quy trình bảo mật” đều đúng, và phải chọn phương án gộp hai nhóm này. Phần mềm diệt virus và tường lửa chỉ là công cụ cụ thể, không phải thành phần."
 },
 "66": {
  "p": "Mô hình “Defence in Depth” đề xuất:",
  "e": "Defence in Depth là phòng vệ nhiều lớp có chiều sâu: tạo ra nhiều lớp bảo vệ, kết hợp tác dụng của từng lớp để lớp này bị vượt qua thì vẫn còn lớp khác. Dùng một tường lửa duy nhất đi ngược nguyên tắc này, vì slide nhấn mạnh một công cụ riêng rẽ thường không đảm bảo an toàn. Hạn chế truy cập Internet chỉ là một biện pháp đơn lẻ, không phải nội dung của mô hình."
 },
 "67": {
  "p": "Tính sẵn dùng (Availability) có thể đo l",
  "e": "Slide nêu tính sẵn dùng có thể đo bằng thời gian cung cấp dịch vụ (Uptime), thời gian ngừng cung cấp dịch vụ (Downtime) và tỷ lệ phục vụ A = Uptime/(Uptime + Downtime). Cả ba đại lượng đều là thước đo hợp lệ nên phải chọn phương án gộp đủ. Ngoài ra còn có thời gian trung bình giữa các sự cố, thời gian trung bình để sửa chữa và thời gian khôi phục sau sự cố."
 },
 "68": {
  "p": "Lớp nào của mô hình Phòng vệ thực hiện c",
  "e": "Bảo vệ vùng hạn chế truy cập nghĩa là chia mạng thành các vùng, phân đoạn riêng và áp dụng biện pháp bảo vệ phù hợp cho từng phân đoạn, để sự cố ở một nơi khó lan sang nơi khác. Lớp tường lửa, mạng riêng ảo đóng vai trò điểm kiểm soát ra vào phân đoạn mạng. Lớp chính sách và thủ tục là quy định quản lý, không trực tiếp bảo vệ phân đoạn mạng."
 },
 "69": {
  "p": "Đâu là hành vi vi phạm vùng người dùng?",
  "e": "Thiếu ý thức, coi nhẹ vấn đề an ninh, tải ảnh, nhạc, video và phá hoại dữ liệu, hệ thống đều là hành vi của con người, được slide xếp vào vùng người dùng. Truy cập trái phép vào máy trạm, hệ thống, ứng dụng và dữ liệu là đe dọa của vùng máy trạm. Truy cập trái phép vào hệ thống CNTT, ứng dụng và dữ liệu được nêu ở vùng truy nhập từ xa."
 },
 "70": {
  "p": "Thành phần nào của ATTT đảm bảo vận hành",
  "e": "An toàn máy tính và dữ liệu lo cho chính máy tính: an toàn hệ điều hành, ứng dụng, dịch vụ, điều khiển truy nhập, mã hóa, chống phần mềm độc hại và sao lưu dữ liệu. An ninh mạng bảo vệ hệ thống mạng và thông tin truyền trên mạng. Quản lý an toàn thông tin lo về rủi ro và giám sát thực thi, còn chính sách đưa ra các quy định làm căn cứ."
 },
 "71": {
  "p": "Tỉ lệ phục vụ tính sẵn dùng của dữ liệu ",
  "e": "Tỷ lệ phục vụ là phần thời gian hệ thống hoạt động trên tổng thời gian: A = Uptime/(Uptime + Downtime), giá trị luôn nằm trong khoảng từ 0 đến 1. Uptime/Downtime chỉ là tỷ số giữa hai khoảng thời gian và có thể lớn hơn 1; (Uptime + Downtime)/Downtime cũng không nhỏ hơn 1. Delay không phải đại lượng có trong công thức."
 },
 "72": {
  "p": "Một hệ thống thông tin dựa trên máy tính",
  "e": "Slide nêu các thành phần của hệ thống thông tin dựa trên máy tính gồm phần cứng, phần mềm, cơ sở dữ liệu, mạng và thủ tục (Procedures), tương ứng với phần cứng, phần mềm, dữ liệu, mạng và quy trình. Hệ điều hành, trình duyệt đều chỉ là phần mềm. Điện thoại, máy in là vài thiết bị riêng lẻ, email là một dịch vụ, còn nhân viên, văn phòng không nằm trong danh sách này."
 },
 "73": {
  "p": "Tính bí mật (Confidentiality) đảm bảo:",
  "e": "Tính bí mật nghĩa là chỉ người dùng có thẩm quyền mới được truy nhập thông tin. Cho mọi người đều truy cập là đánh mất tính bí mật, còn nói thuộc tính này không liên quan đến quyền truy cập là ngược với định nghĩa. Xóa thông tin sau khi sử dụng không phải cách định nghĩa bí mật, vì thông tin vẫn cần tồn tại để người có quyền sử dụng."
 },
 "74": {
  "p": "Việc đảm bảo an toàn cho hệ thống mạng v",
  "e": "Bảo vệ hệ thống mạng và thông tin truyền trên mạng, chống tấn công, xâm nhập là nhiệm vụ của an ninh mạng, với các công cụ như tường lửa, proxy, VPN, SSL/TLS và hệ thống phát hiện, ngăn chặn xâm nhập. An toàn máy tính và dữ liệu tập trung vào máy tính và dữ liệu lưu trên đó. Quản lý và chính sách an toàn thông tin thuộc mặt quản trị, quy định."
 },
 "75": {
  "p": "Vùng nào là vùng có nhiều mối đe dọa và ",
  "e": "Vùng người dùng có nhiều mối đe dọa và nguy cơ nhất vì con người khó kiểm soát: thiếu ý thức, vi phạm chính sách, dùng USB cá nhân, nhân viên bất mãn phá hoại hoặc chiếm đoạt thông tin. Danh sách đe dọa của vùng này trong slide cũng dài nhất. Vùng truy cập từ xa, LAN-to-WAN và hệ thống/ứng dụng có nguy cơ thiên về kỹ thuật, có thể giảm bằng cấu hình và giám sát."
 },
 "76": {
  "p": "Lỗ hổng an ninh trong hệ điều hành là ng",
  "e": "Lỗ hổng hệ điều hành có thể xuất hiện ở mọi nơi có máy tính. Slide nêu lỗ hổng trong hệ điều hành máy trạm ở vùng máy trạm, lỗ hổng trong hệ điều hành máy chủ ở vùng LAN, và lỗ hổng trong quản lý phần mềm ứng dụng của hệ điều hành máy chủ ở vùng hệ thống/ứng dụng. Vì đề hỏi hệ điều hành nói chung nên phải gộp cả ba vùng; nếu hỏi riêng hệ điều hành máy chủ thì chọn vùng LAN."
 },
 "77": {
  "p": "Lớp nào của mô hình Phòng vệ thực hiện c",
  "e": "Tường lửa đặt ở cổng vào của mạng, mọi gói tin ra vào đều phải đi qua, nên lớp tường lửa, mạng riêng ảo đóng vai trò điểm truy cập duy nhất đến một phân đoạn mạng. Lớp bảo vệ vùng hạn chế truy cập có nhiệm vụ khác là cung cấp biện pháp bảo vệ cho từng phân đoạn. Lớp chính sách và thủ tục chỉ đưa ra quy định, không phải điểm kiểm soát lưu lượng."
 },
 "78": {
  "p": "Các thành phần của Hệ thống thông tin là",
  "e": "Xét theo chức năng, hệ thống thông tin gồm đầu vào (Input) để thu thập dữ liệu, thành phần xử lý (Processing) để biến dữ liệu thành thông tin và đầu ra (Output) để kết xuất kết quả. Phương án “mạng, xử lí, In-out” đưa mạng vào thay cho cấu trúc ba khâu này. Môi trường và tổ chức là bối cảnh hoạt động, còn phản hồi chỉ là thông tin quay lại để điều chỉnh hệ thống."
 },
 "79": {
  "p": "Hệ thống mạng riêng ảo (VPN) được sử dụn",
  "e": "VPN tạo một kênh mã hóa đi qua mạng công cộng như Internet, nhờ đó thông tin truyền giữa các mạng khác nhau, chẳng hạn trụ sở và chi nhánh, được giữ bí mật. Kết nối thiết bị trong mạng nội bộ là việc của mạng LAN với switch, điểm truy cập. VPN không làm tăng tốc độ, thậm chí có thể chậm hơn do phải mã hóa, và cũng không có chức năng quét virus."
 },
 "80": {
  "p": "Hệ thống thông tin dựa trên máy tính thư",
  "e": "Theo ngân hàng đề, ba thành phần thường có là phần cứng, phần mềm và mạng/truyền thông; bộ có “tiến trình, thiết bị” không theo cách phân chia của môn học. Lưu ý: slide nêu đủ năm thành phần là phần cứng, phần mềm, cơ sở dữ liệu, mạng và thủ tục, nên bộ “phần cứng, phần mềm, dữ liệu” cũng là một tập con hợp lý. Khi gặp câu hỏi số lượng, hãy nhớ con số năm."
 },
 "81": {
  "p": "Vùng nào cho phép người dùng kết nối từ ",
  "e": "Vùng truy cập từ xa (Remote Access domain) là nơi người dùng ở bên ngoài kết nối vào hệ thống CNTT của tổ chức qua Internet, vì thế cũng chịu nhiều tấn công vào đăng nhập. Vùng LAN-to-WAN là ranh giới giữa mạng nội bộ và mạng ngoài, không phải dịch vụ kết nối cho người dùng ở xa. Vùng người dùng nói về con người, vùng hệ thống/ứng dụng chứa máy chủ và dữ liệu."
 },
 "82": {
  "p": "Các thuộc tính cơ bản của ATTT là:",
  "e": "Ba thuộc tính cơ bản của an toàn thông tin là bí mật (Confidentiality), toàn vẹn (Integrity) và sẵn dùng (Availability); “sẵn sàng” ở đây chính là sẵn dùng. “Nhanh chóng” nói về hiệu năng, còn “an toàn” là mục tiêu chung, đều không phải thuộc tính cơ bản. Xác thực và không chối bỏ là các yêu cầu bổ sung, và phương án chứa chúng lại thiếu toàn vẹn và sẵn dùng."
 },
 "83": {
  "p": "Nguyên tắc đảm bảo ATTT, hệ thống và mạn",
  "e": "Slide phát biểu nguyên tắc là phòng vệ nhiều lớp có chiều sâu (Defence in Depth): tạo nhiều lớp bảo vệ và kết hợp tác dụng của chúng. Phương án chỉ ghi “phòng vệ nhiều lớp” đúng hướng nhưng thiếu yếu tố chiều sâu nên chưa đầy đủ. Phòng vệ một lớp, dù có thêm chữ chiều sâu, vẫn trái nguyên tắc vì một lớp riêng rẽ thường không đảm bảo an toàn."
 },
 "84": {
  "p": "Mô hình đảm bảo an toàn thông tin theo M",
  "e": "Mô hình bảy lớp theo mức truy cập gồm dữ liệu, ứng dụng, máy chủ, mạng nội bộ (Internal network), phạm vi (Perimeter), vật lý và chính sách. Các phương án dùng “quy tắc” sai vì lớp ngoài cùng là chính sách, và “phần mềm” không phải tên của lớp ứng dụng. Lưu ý: “mạng cục bộ” gần nghĩa với “mạng nội bộ”, nên phương án đó chỉ bị loại vì không đúng thuật ngữ của mô hình."
 },
 "85": {
  "p": "Internet of everything (IOE) bao gồm:",
  "e": "Internet of Everything (IoE) mở rộng IoT bằng cách kết nối bốn yếu tố: con người (People), sự vật/thiết bị (Things), dữ liệu (Data) và quá trình (Process). Phương án có Internet nhưng thiếu quá trình là sai, vì Internet là môi trường kết nối chứ không phải một yếu tố trong bộ bốn. Trạm kết nối và hạ tầng mạng cũng chỉ là phương tiện truyền dẫn."
 },
 "86": {
  "p": "Trong 7 vùng cơ sở hạ tầng CNTT, vùng nà",
  "e": "Vùng người dùng có nhiều mối đe dọa và nguy cơ nhất vì phụ thuộc vào hành vi con người: thiếu ý thức, coi nhẹ hoặc vi phạm chính sách, đưa USB cá nhân vào hệ thống, nhân viên bất mãn phá hoại. Vùng truy nhập từ xa nổi bật với tấn công vét cạn mật khẩu, vùng LAN với lỗ hổng máy chủ, vùng WAN với nghe trộm và DoS/DDoS, đều là các nguy cơ kỹ thuật cụ thể hơn."
 },
 "87": {
  "p": "Các lỗ hổng an ninh trong HĐH máy chủ là",
  "e": "Lỗ hổng an ninh trong hệ điều hành máy chủ được slide xếp vào vùng mạng LAN, nơi các máy chủ nội bộ hoạt động. Vùng máy trạm cũng có lỗ hổng hệ điều hành nhưng là hệ điều hành máy trạm. Vùng LAN-to-WAN nói về lỗ hổng trong bộ định tuyến, tường lửa và thiết bị mạng khác, còn vùng WAN nói về nghe trộm, dữ liệu truyền dạng rõ và DoS/DDoS."
 },
 "88": {
  "p": "Internet of Everything (IoE) bao gồm các",
  "e": "IoE kết nối bốn yếu tố: con người (People), sự vật (Things), dữ liệu (Data) và quá trình (Process), trong đó quá trình giúp đưa đúng thông tin đến đúng người, đúng lúc. Kết nối hay truyền dẫn là phương tiện liên kết các yếu tố chứ không phải một yếu tố riêng. Phương án chỉ có con người, sự vật và dữ liệu thì thiếu mất quá trình."
 },
 "89": {
  "p": "Hệ thống thông tin dựa trên máy tính gồm",
  "e": "Slide liệt kê năm thành phần của hệ thống thông tin dựa trên máy tính: phần cứng (Hardware), phần mềm (Software), cơ sở dữ liệu (Databases), mạng (Networks) và tập các lệnh kết hợp (Procedures). Con số 3 hoặc 4 thường do bỏ sót thủ tục, cơ sở dữ liệu hoặc mạng. Con số 6 xuất hiện nếu tính thêm yếu tố khác như con người, vốn không có trong danh sách của slide."
 },
 "90": {
  "p": "Trong các yêu cầu đảm bảo an toàn hệ thố",
  "e": "Tính bí mật được định nghĩa là chỉ người dùng có thẩm quyền mới được truy nhập thông tin. Thông tin chỉ được sửa đổi bởi người có thẩm quyền là tính toàn vẹn, còn người dùng hợp pháp truy nhập được bất cứ khi nào có yêu cầu là tính sẵn dùng. Nói tin tặc không thể tấn công được hệ thống là không thực tế, vì không tồn tại hệ thống an toàn tuyệt đối."
 },
 "91": {
  "p": "Thuộc tính sẵn dùng (availability) trong",
  "e": "Sẵn dùng nghĩa là thông tin, hệ thống có thể được truy nhập bởi người dùng hợp pháp bất cứ khi nào họ có yêu cầu. Điểm mấu chốt là người dùng hợp pháp, nên đảm bảo cho mọi người đều truy cập được là sai và còn phá vỡ tính bí mật. Giới hạn số người truy cập là quản lý tải, còn yêu cầu xác thực 2 bước là biện pháp kiểm soát truy nhập."
 },
 "92": {
  "p": "Đâu KHÔNG phải là nguy cơ, đe dọa đối vớ",
  "e": "Slide liệt kê các nguy cơ đối với thông tin, hệ thống, mạng gồm tin tặc, lạm dụng từ người dùng, phần mềm độc hại, nghe trộm, đánh cắp, sửa đổi thông tin và lỗi phần cứng, phần mềm. Bị lừa mất tiền khi đặt hàng trực tuyến là thiệt hại tài chính cá nhân do gian lận thương mại, không trực tiếp xâm hại thông tin hay hệ thống. Tuy vậy, lừa đảo trực tuyến cũng có thể đi kèm việc đánh cắp thông tin."
 },
 "93": {
  "p": "Phòng chống tấn công APT hiệu quả nhất l",
  "e": "APT là tấn công có chủ đích, dùng kỹ thuật tiên tiến và kiên trì trong thời gian dài qua nhiều giai đoạn, nên không một biện pháp đơn lẻ nào đủ sức chống lại. Cần bảo mật nhiều lớp, giám sát liên tục để phát hiện hoạt động bất thường và cập nhật phần mềm để vá lỗ hổng. Mật khẩu mạnh hay phần mềm diệt virus cơ bản chỉ chặn được một phần, còn chặn mọi email bên ngoài thì không khả thi."
 },
 "94": {
  "p": "Trong tấn công khai thác lỗi tràn bộ đệm",
  "e": "Shellcode được chèn thẳng vào bộ nhớ của tiến trình đang chạy và CPU phải thực hiện được ngay, nên nó phải ở dạng mã máy. Mã hợp ngữ cần được hợp dịch, mã C/C++ cần được biên dịch, còn mã Java cần máy ảo Java, nên cả ba đều không chạy trực tiếp được khi nằm trong bộ đệm. Kẻ tấn công có thể viết shellcode bằng hợp ngữ, nhưng thứ được chèn vào vẫn là mã máy."
 },
 "95": {
  "p": "Tìm phát biểu đúng trong các phát biểu s",
  "e": "Điểm yếu hệ thống là các lỗi hay khiếm khuyết về thiết kế, cài đặt, phần cứng hoặc phần mềm tồn tại trong hệ thống, vì vậy cả mô đun phần cứng và phần mềm đều có thể có điểm yếu. Các phát biểu giới hạn chỉ ở phần cứng hoặc chỉ ở phần mềm đều thiếu. Điểm yếu cũng tồn tại sẵn trước khi bị tấn công; tấn công chỉ khai thác nó chứ không phải lúc đó nó mới xuất hiện."
 },
 "96": {
  "p": "Các lỗ hổng bảo mật thường tồn tại nhiều",
  "e": "Phần lớn lỗ hổng được phát hiện nằm ở phần mềm ứng dụng, vì số lượng ứng dụng rất lớn, do nhiều nhà phát triển khác nhau viết và chất lượng kiểm thử không đồng đều. Hệ điều hành và các dịch vụ mạng cũng có nhiều lỗ hổng nhưng chiếm tỷ lệ nhỏ hơn so với toàn bộ các ứng dụng. Các thành phần phần cứng có số lỗ hổng được công bố ít hơn nhiều."
 },
 "97": {
  "p": "Lỗi tràn bộ đệm là lỗi trong khâu:",
  "e": "Lỗi tràn bộ đệm là lỗi trong khâu lập trình phần mềm: lập trình viên viết mã ghi dữ liệu vào bộ đệm mà không kiểm tra kích thước, khiến dữ liệu vượt khỏi phạm vi bộ đệm. Khâu thiết kế không quyết định từng thao tác ghi bộ nhớ như vậy. Kiểm thử là khâu giúp phát hiện lỗi, còn quản trị diễn ra khi phần mềm đã vận hành, nên đều không phải nơi sinh ra lỗi này."
 },
 "98": {
  "p": "Đâu không phải là một trong các biện phá",
  "e": "Không dùng user quản trị (root hoặc admin) để chạy ứng dụng là biện pháp phòng chống các vấn đề với điều khiển truy nhập, nhằm hạn chế quyền mà kẻ tấn công có được khi chiếm chương trình. Các biện pháp cho lỗi không kiểm tra đầu vào đều tác động lên dữ liệu: kiểm tra mọi dữ liệu đầu vào, kiểm tra sự hợp lý của nội dung và tạo bộ lọc ký tự đặc biệt, từ khóa."
 },
 "99": {
  "p": "Một trong các dạng lỗ hổng thường gặp tr",
  "e": "Buffer Overflows (lỗi tràn bộ đệm) là một dạng lỗ hổng thường gặp trong hệ điều hành và phần mềm ứng dụng, cùng với không kiểm tra đầu vào và các vấn đề điều khiển truy cập. DDoS và SYN floods là các dạng tấn công từ chối dịch vụ, còn Worms (sâu) là phần mềm độc hại. Chúng có thể khai thác lỗ hổng nhưng bản thân không phải là lỗ hổng."
 },
 "100": {
  "p": "Các vùng bộ nhớ thường bị tràn gồm:",
  "e": "Các vùng nhớ chứa bộ đệm của ứng dụng gồm ngăn xếp (Stack), nơi lưu tham số gọi hàm và dữ liệu cục bộ, và vùng nhớ cấp phát động (Heap), nơi lưu dữ liệu dùng chung của ứng dụng. Vì bộ đệm nằm ở hai vùng này nên tràn thường xảy ra tại đó. Hàng đợi chỉ là một cấu trúc dữ liệu, còn Cache do phần cứng quản lý, chương trình không cấp phát bộ đệm trực tiếp ở đó."
 },
 "101": {
  "p": "Đây là một công cụ kiểm tra lỗ hổng tấn ",
  "e": "SQLmap là công cụ mã mở viết bằng Python, cho phép kiểm tra website để tìm lỗi chèn mã SQL và khai thác lỗi đó trên nhiều hệ quản trị cơ sở dữ liệu. SQLite và SQL Server là các hệ quản trị cơ sở dữ liệu, tức là đối tượng có thể bị tấn công chứ không phải công cụ kiểm tra. SQLCheck không phải công cụ rà quét lỗi chèn mã SQL được giới thiệu trong môn học."
 },
 "102": {
  "p": "Các dạng dữ liệu không cần kiểm tra là",
  "e": "Dữ liệu do chính hệ thống đưa ra không nằm trong nhóm dữ liệu nhập điển hình cần kiểm tra, vì nó không do người dùng hay nguồn bên ngoài cung cấp. Ngược lại, các trường dữ liệu text, các file âm thanh, hình ảnh, đồ họa do người dùng hoặc tiến trình khác cung cấp, và dữ liệu từ mạng hoặc nguồn không tin cậy đều có thể bị kẻ tấn công thao túng nên bắt buộc phải kiểm tra."
 },
 "103": {
  "p": "Sâu SQL Slammer tấn công khai thác lỗi t",
  "e": "Sâu SQL Slammer bùng phát đầu năm 2003, khai thác lỗi tràn bộ đệm trong Microsoft SQL Server 2000 để lây lan qua mạng. SQL Server 2008 và SQL Server 2012 ra đời sau thời điểm đó nên không thể là mục tiêu của sâu. SQL Server 2003 không phải là một phiên bản có thật; con số 2003 dễ gây nhầm vì trùng với năm sâu bùng phát."
 },
 "104": {
  "p": "Lỗ hổng bảo mật (Security vulnerability)",
  "e": "Lỗ hổng bảo mật là điểm yếu trong hệ thống cho phép kẻ tấn công khai thác, gây tổn hại đến các thuộc tính an ninh, an toàn của hệ thống: toàn vẹn, bí mật và sẵn dùng. Chiếm quyền điều khiển, đánh cắp thông tin hay phá hoại làm tê liệt hệ thống chỉ là từng hậu quả cụ thể, nên không đủ khái quát để làm định nghĩa."
 },
 "105": {
  "p": "Điểm yếu là",
  "e": "Điểm yếu hệ thống là các lỗi hay khiếm khuyết về thiết kế, cài đặt, phần cứng hoặc phần mềm tồn tại trong hệ thống. Các mô tả chỉ nói tới khiếm khuyết của phần mềm, lỗi khi xây dựng phần cứng hoặc lỗi trong kết nối mạng đều chỉ nêu một bộ phận, trong khi điểm yếu có thể nằm ở bất kỳ thành phần nào của hệ thống."
 },
 "106": {
  "p": "Công cụ Vulnerability scanner cho phép t",
  "e": "Vulnerability scanner (công cụ quét lỗ hổng) dùng để thu thập thông tin về các điểm yếu/lỗ hổng đã biết của hệ thống máy tính hoặc mạng, bằng cách gửi các thông điệp được tạo đặc biệt và xem hệ thống phản hồi ra sao. Tìm cổng dịch vụ đang mở là việc của công cụ quét cổng, nghe trộm và bắt gói tin là việc của sniffer, còn chặn bắt và sửa đổi thông tin là hành vi tấn công chủ động."
 },
 "107": {
  "p": "Nguyên nhân của sự tồn tại các điểm yếu ",
  "e": "Điểm yếu có thể phát sinh ở mọi khâu trong quá trình phát triển và vận hành: lỗi thiết kế, lỗi cài đặt và lập trình, lỗi cấu hình hoạt động và lỗi quản trị. Mỗi nguyên nhân riêng như chỉ cấu hình, chỉ quản trị hoặc chỉ thiết kế và lập trình đều đúng nhưng chưa đủ, nên nội dung bao quát tất cả các khâu là chính xác nhất."
 },
 "108": {
  "p": "Các lỗ hổng tồn tại phổ biến trong hệ đi",
  "e": "Danh sách các dạng lỗ hổng thường gặp trong hệ điều hành và phần mềm ứng dụng bắt đầu bằng lỗi tràn bộ đệm và lỗi không kiểm tra đầu vào, sau đó mới đến các vấn đề điều khiển truy cập, xác thực, trao quyền và mật mã. Lỗi cài đặt, cấu hình và quản trị là nguyên nhân làm phát sinh điểm yếu, không phải tên các dạng lỗ hổng trong danh sách này."
 },
 "109": {
  "p": "Việc quản lý, khắc phục các lỗ hổng bảo ",
  "e": "Nguyên tắc chung là cân bằng giữa An toàn (Secure), Hữu dụng (Usable) và Rẻ tiền (Cheap). Hệ thống quá an toàn có thể khó sử dụng hoặc tốn kém, còn quá rẻ hay quá tiện lợi lại dễ mất an toàn, nên phải dung hòa cả ba yếu tố. Tin cậy và Chất lượng là các tính chất tốt nhưng không thuộc bộ ba của nguyên tắc này."
 },
 "110": {
  "p": "Kẻ tấn công có thể kiểm tra tất cả các .",
  "e": "Khi chương trình không kiểm tra đầu vào, kẻ tấn công có thể kiểm tra các dữ liệu đầu vào và thử tất cả các khả năng có thể để khai thác, nên cặp từ cần điền là Dữ liệu / Khả năng. Từ Bước không hợp với cụm đầu vào vì thứ được nhập vào chương trình là dữ liệu. Từ Phương thức không khớp với cách diễn đạt của bài giảng, vốn nói về mọi khả năng có thể xảy ra."
 },
 "111": {
  "p": "Các thành phần chính của hệ thống máy tí",
  "e": "Hệ thống máy tính gồm hai thành phần chính: hệ thống phần cứng (CPU, ROM, RAM, bus, các giao diện ghép nối, thiết bị ngoại vi) và hệ thống phần mềm (hệ điều hành, các phần mềm ứng dụng). Tổ hợp CPU, bộ nhớ, HDD và bus chỉ thuộc phần cứng. Các tổ hợp trộn CPU với hệ điều hành và ứng dụng chỉ liệt kê một số bộ phận nên không đầy đủ."
 },
 "112": {
  "p": "Tác hại của lỗi tràn bộ đệm là",
  "e": "Lỗi tràn bộ đệm có thể khiến ứng dụng ngừng hoạt động, gây mất dữ liệu hoặc thậm chí giúp kẻ tấn công kiểm soát hệ thống, nên câu trả lời đầy đủ phải gồm cả ba mức tác hại. Các mô tả chỉ nói chương trình ngừng hoạt động, chỉ nói mất dữ liệu, hoặc chỉ nói chiếm quyền kiểm soát đều mới nêu một phần. Ngoài ra, không phải lỗi tràn nào cũng khai thác được."
 },
 "113": {
  "p": "Trong tấn công khai thác lỗi tràn bộ đệm",
  "e": "Kẻ tấn công thường khó đoán chính xác địa chỉ bắt đầu của shellcode trong bộ nhớ. Chuỗi lệnh NOP không làm gì ngoài việc chuyển sang lệnh kế tiếp, nên chỉ cần địa chỉ trở về rơi vào bất kỳ chỗ nào trong chuỗi này thì CPU sẽ trượt dần tới shellcode, làm tăng khả năng mã tấn công được thực hiện. NOP không tạo ra lỗi tràn, không gây lỗi chương trình và cũng không tăng sức phá hoại."
 },
 "114": {
  "p": "Đây là một trong các biện pháp phòng chố",
  "e": "Cơ chế cấm thực hiện mã trong vùng dữ liệu (DEP – Data Execution Prevention) khiến shellcode dù đã được chèn vào Stack cũng không chạy được, nên là biện pháp phòng chống trực tiếp. Tường lửa lọc lưu lượng mạng, xác thực mạnh kiểm tra danh tính người dùng, còn mật mã bảo vệ nội dung thông tin; cả ba đều không ngăn chương trình ghi dữ liệu vượt bộ đệm hay thực hiện mã đã chèn."
 },
 "115": {
  "p": "Các loại điểm yếu của hệ thống là",
  "e": "Điểm yếu hệ thống được chia thành ba loại: điểm yếu đã biết và đã được khắc phục, điểm yếu đã biết nhưng chưa được khắc phục, và điểm yếu chưa biết/chưa được phát hiện. Vì cả ba loại đều được nêu trong câu hỏi nên phải chọn nội dung bao gồm tất cả. Loại chưa biết đặc biệt nguy hiểm vì chưa có bản vá hay biện pháp khắc phục."
 },
 "116": {
  "p": "Khi khai thác lỗi tràn bộ đệm, tin tặc t",
  "e": "Khi hàm kết thúc, CPU lấy địa chỉ trở về (ret) trên ngăn xếp để biết phải thực hiện tiếp ở đâu. Kẻ tấn công gây tràn để ghi đè địa chỉ này, làm nó trỏ tới mã độc đã chèn, nhờ đó chuyển hướng luồng thực hiện. Bộ đệm, biến cục bộ và con trỏ khung ngăn xếp (sfp) có thể bị ghi đè trên đường tràn, nhưng chúng và các biến đầu vào không trực tiếp quyết định nơi hàm quay về."
 },
 "117": {
  "p": "Một trong các biện pháp cụ thể cho quản ",
  "e": "Theo ngân hàng đề, biện pháp cần chọn là định kỳ cập nhật các bản vá và nâng cấp hệ điều hành, vì bản vá trực tiếp khắc phục lỗ hổng đã biết. Nâng cấp phần cứng không vá được lỗ hổng phần mềm, còn nâng cấp phần mềm nói chung thì chưa nêu việc cập nhật bản vá. Lưu ý: cập nhật thông tin về lỗ hổng từ các trang web chính thức cũng là một biện pháp trong bài giảng (dùng từ thường xuyên thay vì định kỳ)."
 },
 "118": {
  "p": "Đâu là dạng lỗ hổng bảo mật thường gặp t",
  "e": "Lỗi tràn bộ đệm (buffer overflows) đứng đầu danh sách các dạng lỗ hổng bảo mật thường gặp trong hệ điều hành và phần mềm ứng dụng. Lỗi thiết kế, lỗi cấu hình và lỗi quản trị là các nguyên nhân hay các khâu làm phát sinh điểm yếu, chứ không phải tên một dạng lỗ hổng cụ thể trong danh sách này."
 },
 "119": {
  "p": "Đâu không phải là phương pháp phòng chốn",
  "e": "Dùng công cụ phân tích mã tự động để tìm các điểm có khả năng xảy ra lỗi là biện pháp phòng chống lỗi tràn bộ đệm, không thuộc nhóm phòng chống lỗ hổng điều khiển truy cập. Nhóm này tập trung vào quyền: không dùng user quản trị để chạy ứng dụng, luôn chạy ứng dụng với quyền tối thiểu, và kiểm soát chặt người dùng, nhất là người dùng ngầm định kiểu everyone."
 },
 "120": {
  "p": "Đâu là biện pháp được sử dụng để phòng c",
  "e": "Theo ngân hàng đề, biện pháp cần chọn là kiểm tra tất cả dữ liệu đầu vào, đặc biệt là dữ liệu từ người dùng và nguồn không tin cậy, vì bao quát nhất. Chạy ứng dụng với quyền tối thiểu là biện pháp cho điều khiển truy nhập, còn dùng giải thuật mã hóa hay hàm băm yếu là một điểm yếu. Lưu ý: tạo bộ lọc ký tự đặc biệt cũng là biện pháp chống lỗi này trong bài giảng, nhưng cần lọc cả từ khóa."
 },
 "121": {
  "p": "Trong điểm yếu bảo mật do các điều kiện ",
  "e": "Trong điều kiện đua tranh (race condition), kẻ tấn công lợi dụng khoảng thời gian giữa 2 sự kiện để chèn mã độc, đổi tên file hoặc can thiệp vào hoạt động bình thường của hệ thống. Từ Khoảng cách không phù hợp vì lỗi này liên quan đến thời điểm và trật tự xảy ra của các sự kiện. Thay đổi biến không phải hành động được bài giảng nêu trong mô tả này."
 },
 "122": {
  "p": "Đâu là một thao tác an toàn đối với file",
  "e": "Sử dụng mật khẩu và quyền phù hợp để truy cập giúp chỉ người có thẩm quyền mới đọc/ghi được file, nên là thao tác an toàn. Ba nội dung còn lại đều là thao tác không an toàn với file: đọc/ghi file ở nơi người dùng khác cũng ghi được, không kiểm tra loại file, link hay thuộc tính trước khi dùng, và không kiểm tra mã trả về sau mỗi thao tác."
 },
 "123": {
  "p": "Các lỗ hổng bảo mật trên hệ thống là do:",
  "e": "Lỗ hổng có thể đến từ nhiều nguồn: dịch vụ được cung cấp có lỗi, bản thân hệ điều hành có khiếm khuyết, và con người tạo ra lỗi khi thiết kế, lập trình, cấu hình hoặc quản trị. Vì cả ba nguồn này đều có thể gây ra lỗ hổng nên phải chọn nội dung bao gồm tất cả. Nếu chỉ chọn riêng dịch vụ, hệ điều hành hay con người thì chưa đầy đủ."
 },
 "124": {
  "p": "Mức độ nghiêm trọng chia theo Microsoft ",
  "e": "Microsoft chia mức độ nghiêm trọng của lỗ hổng thành 4 mức: Nguy hiểm (Critical), Quan trọng (Important), Trung bình (Moderate) và Thấp (Low). Mức cao nhất là Nguy hiểm chứ không phải Cao, và mức kế tiếp là Quan trọng. Từ Cao (High) thuộc thang 3 mức Cao, Trung bình, Thấp của một số tổ chức khác, còn Yếu và Không quan trọng không có trong thang của Microsoft."
 },
 "125": {
  "p": "Một điều kiện đua tranh tồn tại khi có s",
  "e": "Điều kiện đua tranh tồn tại khi sự thay đổi trật tự của 2 hay một số sự kiện gây ra sự thay đổi hành vi của hệ thống. Bản chất của lỗi là chương trình chỉ chạy đúng nếu các sự kiện xảy ra theo đúng trật tự, nên từ Vị trí không phù hợp. Thứ bị thay đổi là hành vi, tức kết quả hoạt động của hệ thống, chứ không phải Quá trình."
 },
 "126": {
  "p": "Đâu không phải là 1 vấn đề xảy ra với cơ",
  "e": "Chọn mật khẩu đủ mạnh là biện pháp tăng an toàn cho xác thực, không phải là một vấn đề của nó. Các vấn đề thật sự với xác thực gồm: mật khẩu lưu dưới dạng rõ nên dễ bị lộ, mật khẩu đơn giản, dễ đoán hoặc dùng trong thời gian dài, và cơ chế xác thực không đủ mạnh, ví dụ cơ chế xác thực của giao thức HTTP."
 },
 "127": {
  "p": "Đâu không phải là 1 biện pháp khắc phục ",
  "e": "Cho người dùng truy nhập vào mọi tác vụ của hệ thống trái với nguyên tắc chỉ cấp quyền vừa đủ để thực hiện công việc được giao; cấp thừa quyền dễ dẫn đến lạm dụng. Các biện pháp đúng gồm: thường xuyên cập nhật thông tin về điểm yếu, lỗ hổng từ trang web chính thức, có chính sách quản trị người dùng, mật khẩu và quyền truy nhập chặt chẽ, và dùng tường lửa, proxies ở lớp ngoài."
 },
 "128": {
  "p": "Khi kiểm soát truy cập bị lỗi, một người",
  "e": "Khi kiểm soát truy nhập bị lỗi, một người dùng bình thường có thể đoạt quyền của người quản trị và toàn quyền truy nhập vào hệ thống. Từ Đoạt quyền thể hiện việc chiếm quyền trái phép nhờ khai thác lỗi. Xin quyền và Mượn quyền ngụ ý được người quản trị đồng ý, còn Đưa quyền là hành động của người cấp quyền, nên đều không đúng với tình huống tấn công."
 },
 "129": {
  "p": "Biện pháp không thể phòng chống hiệu quả",
  "e": "Công cụ gỡ rối (debugger) dùng để tìm lỗi trong giai đoạn phát triển, không phải cơ chế bảo vệ chương trình khi đang vận hành nên không ngăn chặn hiệu quả được tấn công tràn bộ đệm. Các biện pháp hiệu quả gồm: kiểm tra mã nguồn để tìm và khắc phục chỗ có thể tràn, đặt cơ chế DEP không cho thực hiện mã trong dữ liệu, và dùng thư viện an toàn hoặc ngôn ngữ không gây tràn."
 },
 "130": {
  "p": "Để đảm bảo an toàn cho hệ thống điều khi",
  "e": "Nếu ứng dụng chạy bằng tài khoản quản trị, kẻ tấn công chiếm được quyền điều khiển ứng dụng sẽ có toàn quyền truy nhập vào hệ thống. Vì vậy không dùng root hoặc admin để chạy ứng dụng là biện pháp của điều khiển truy nhập. Không cài chương trình từ nguồn không tin cậy, không mở email lạ hay cấm chương trình điều khiển từ xa chủ yếu nhằm phòng phần mềm độc hại và lừa đảo."
 },
 "131": {
  "p": "Đâu là một trong các biện pháp phòng chố",
  "e": "Thư viện lập trình an toàn giúp tránh ghi dữ liệu vượt bộ đệm, còn cơ chế cấm thực hiện mã trong dữ liệu (DEP) khiến mã độc đã chèn vào không chạy được, nên cả hai cùng chống trực tiếp tấn công này. Tường lửa kiểm soát lưu lượng mạng, xác thực mạnh kiểm tra danh tính, còn mật mã bảo vệ thông tin; chúng không xử lý được lỗi ghi vượt bộ nhớ của chương trình."
 },
 "132": {
  "p": "Một điểm yếu điển hình trong hệ thống đi",
  "e": "Mật khẩu là thông tin dùng để xác thực danh tính của chủ thể, nên mật khẩu dễ đoán hoặc lưu dưới dạng rõ là điểm yếu của khâu xác thực. Trao quyền diễn ra sau khi đã xác thực, và điểm yếu của nó là cơ chế cấp hay kiểm tra quyền dễ bị vượt qua, ví dụ trang web chỉ ẩn link mà không kiểm tra quyền. Quản trị cũng là một dịch vụ của hệ thống kiểm soát truy cập, nhưng nó lo việc thêm, bớt, sửa đổi thông tin tài khoản và quyền truy cập của người dùng, không phải việc kiểm tra mật khẩu."
 },
 "133": {
  "p": "Lỗ hổng (Vulnerability) là gì?",
  "e": "Lỗ hổng là điểm yếu trong hệ thống cho phép mối đe dọa hoặc kẻ tấn công khai thác, gây tổn hại đến tính toàn vẹn, bí mật và sẵn dùng của hệ thống. Lỗi cấu hình, lỗi phần mềm và lỗi phần cứng đều có thể dẫn tới lỗ hổng, nhưng mỗi loại chỉ là một trường hợp riêng nên không thể dùng làm định nghĩa chung."
 },
 "134": {
  "p": "Đâu là một công cụ có khả năng rà quét c",
  "e": "Acunetix Web Vulnerability Scanner thuộc nhóm công cụ rà quét lỗ hổng ứng dụng web và có thể phát hiện các lỗi chèn mã SQL. Nmap là công cụ quét cổng dịch vụ. Nessus vulnerability scanner và Microsoft Baseline Security Analyzer được xếp vào nhóm rà quét lỗ hổng ở mức hệ thống, trong đó công cụ của Microsoft tập trung vào Windows và các phần mềm của hãng, không chuyên cho trang web."
 },
 "135": {
  "p": "Các vấn đề về xác thực và trao quyền (Au",
  "e": "Khi xác thực hoặc trao quyền có lỗi, kẻ tấn công có thể mạo danh người khác hoặc vượt qua bước kiểm tra quyền, nhờ đó người không được uỷ quyền vẫn thực hiện được các hành động đặc quyền, kể cả đoạt quyền quản trị. Lỗi tràn bộ đệm là lỗi lập trình thuộc dạng lỗ hổng khác. Hệ thống chậm hơn hay người dùng hợp pháp không truy cập được là vấn đề về hiệu năng, tính sẵn dùng, không phải hậu quả đặc trưng ở đây."
 },
 "136": {
  "p": "OpenVAS là một công cụ mã nguồn mở dùng ",
  "e": "OpenVAS là công cụ mã nguồn mở dùng để quét và phát hiện các lỗ hổng bảo mật trong hệ thống mạng, tương tự vai trò của Nessus. Công cụ này đưa ra kết quả và gợi ý khắc phục nhưng không tự vá lỗ hổng, cũng không quản lý bản vá tự động. Báo cáo mà nó tạo ra nói về lỗ hổng tìm được, không phải báo cáo về các cuộc tấn công mạng."
 },
 "137": {
  "p": "Nessus là công cụ gì trong bảo mật?",
  "e": "Nessus Vulnerability Scanner thuộc nhóm công cụ rà quét lỗ hổng bảo mật hệ thống: nó quét hệ thống để tìm các lỗ hổng, điểm yếu và không phụ thuộc vào nền tảng. Ứng dụng quản lý mật khẩu dùng để lưu trữ mật khẩu, phần mềm diệt virus phát hiện và loại bỏ mã độc, còn chương trình mã hóa bảo vệ nội dung dữ liệu; đó đều không phải chức năng của Nessus."
 },
 "138": {
  "p": "Công cụ nào dưới đây có thể được sử dụng",
  "e": "Nessus là công cụ rà quét lỗ hổng bảo mật hệ thống, dùng để tìm các lỗ hổng, điểm yếu trên máy tính và mạng. Wireshark dễ gây nhầm vì cũng là công cụ an ninh mạng, nhưng nó dùng để bắt và phân tích gói tin truyền trên mạng chứ không quét lỗ hổng. Adobe Reader là phần mềm đọc PDF và Microsoft Word là phần mềm soạn thảo văn bản."
 },
 "139": {
  "p": "Để tăng cường khả năng bảo mật cho hệ th",
  "e": "Mỗi dịch vụ mạng đang chạy là một điểm mà kẻ tấn công có thể khai thác, nên tắt các dịch vụ không cần thiết giúp thu hẹp trực tiếp bề mặt tấn công. Mật khẩu ngắn, dễ nhớ thì dễ bị đoán hoặc vét cạn. Cài nhiều phần mềm bảo mật cùng lúc có thể gây xung đột và làm chậm hệ thống. Sao lưu định kỳ rất cần thiết nhưng chủ yếu giúp khôi phục sau sự cố, không ngăn được tấn công."
 },
 "140": {
  "p": "Các máy tính ma/máy tính bị chiếm quyền ",
  "e": "Máy tính ma (zombie, bot) là máy có kết nối Internet bị tin tặc giành quyền kiểm soát, thường được dùng để gửi thư rác và tấn công DDoS vào các máy chủ, website lớn. Hai việc này cần số lượng máy lớn, nguồn phát phân tán và khó lần vết. Chèn mã, tràn bộ đệm hay đánh cắp dữ liệu từ máy chủ cơ sở dữ liệu chủ yếu dựa vào khai thác lỗ hổng cụ thể, không phải công dụng điển hình của zombie."
 },
 "141": {
  "p": "Tấn công nghe lén là kiểu tấn công:",
  "e": "Tấn công thụ động không gây ra thay đổi trên hệ thống, gồm nghe lén và giám sát lưu lượng trên đường truyền. Kẻ nghe lén chỉ bắt các gói tin để phân tích về sau, không sửa đổi dữ liệu. Ngược lại, tấn công chủ động có sửa đổi dữ liệu hoặc giành quyền truy nhập trái phép; chiếm quyền điều khiển cũng thuộc nhóm chủ động này, nên không mô tả đúng nghe lén."
 },
 "142": {
  "p": "Một trong các phương thức lây lan thường",
  "e": "Sâu mạng có ba phương pháp lây lan chính: qua thư điện tử, qua khả năng thực thi từ xa và qua khả năng đăng nhập từ xa. Với thực thi từ xa, sâu lợi dụng lỗ hổng của hệ điều hành, dịch vụ hoặc ứng dụng để chạy một bản sao của nó trên máy khác. Lây qua tài liệu Microsoft Office là đặc trưng của macro virus, sao chép file là con đường lây của virus, còn POP chỉ là giao thức nhận thư."
 },
 "143": {
  "p": "Trong tấn công DDoS phản chiếu hay gián ",
  "e": "Trong DDoS phản chiếu, các zombie gửi yêu cầu giả mạo mang địa chỉ nguồn của nạn nhân đến các Reflector, rồi chính các Reflector gửi trả lời làm ngập lụt nạn nhân. Vì zombie không trực tiếp gửi yêu cầu tấn công, nạn nhân chỉ thấy lưu lượng từ các Reflector nên khó lần vết hơn. Việc tin tặc giấu mặt, dùng nhiều zombie hay giả mạo địa chỉ khi gửi yêu cầu đến nạn nhân đều có ở DDoS trực tiếp, nên không tạo ra khác biệt."
 },
 "144": {
  "p": "Câu lệnh SQL nào tin tặc thường sử dụng ",
  "e": "Khi ứng dụng có lỗi chèn mã SQL, tin tặc dùng UNION SELECT để ghép kết quả của một truy vấn khác, ví dụ tên truy nhập và mật khẩu trong bảng người dùng, vào kết quả truy vấn hiện tại của ứng dụng. UNION INSERT không phải cú pháp hợp lệ, còn SELECT UNION viết sai thứ tự từ khóa. INSERT kết hợp SELECT dùng để chèn dữ liệu vào bảng, không làm dữ liệu bí mật hiển thị ra cho kẻ tấn công."
 },
 "145": {
  "p": "Trên thực tế, có thể giảm khả năng bị tấ",
  "e": "Tấn công xảy ra khi có mối đe dọa kết hợp với lỗ hổng. Không thể triệt tiêu hết các mối đe dọa, vì vậy cũng không thể loại bỏ hết nguy cơ; điều làm được là giảm thiểu các lỗ hổng, qua đó giảm khả năng bị lợi dụng để tấn công. Kiểm soát chặt người dùng có ích nhưng chỉ tác động đến một phần, vì lỗ hổng còn nằm ở hệ điều hành, ứng dụng và mạng."
 },
 "146": {
  "p": "Trojan horse thường được sử dụng để",
  "e": "Trojan horse đội lốt chương trình có ích để người dùng khác kích hoạt. Nhờ vậy nó chạy với quyền của người dùng đó và thực thi gián tiếp những tác vụ mà tác giả không thể làm trực tiếp do không có quyền truy nhập. Các mô tả nói trojan thực thi trực tiếp là sai cơ chế; mô tả chỉ nói tác giả không thể truy nhập thì thiếu điểm mấu chốt là thiếu quyền nên không làm trực tiếp được."
 },
 "147": {
  "p": "Mục đích chính của tấn công giả mạo địa ",
  "e": "Trong IP Spoofing, kẻ tấn công dùng địa chỉ IP giả, thường để đánh lừa máy nạn nhân nhằm vượt qua các hàng rào kiểm soát an ninh. Ví dụ, giả địa chỉ cục bộ của mạng LAN để hưởng chính sách kiểm soát lỏng hơn dành cho máy nội bộ. Đánh cắp dữ liệu trên máy chủ hay máy trạm chỉ có thể là hệ quả về sau; còn chỉ nói vượt qua IPS và IDS thì quá hẹp so với hàng rào an ninh nói chung."
 },
 "148": {
  "p": "Đâu không phải một phương pháp lây lan c",
  "e": "Sâu (worm) có khả năng tự lây nhiễm từ máy này sang máy khác mà không cần sự trợ giúp của người dùng, nên việc cần người dùng đồng ý trái với bản chất của sâu. Ba cách còn lại đều là phương pháp lây lan thật của sâu: gửi bản sao qua thư điện tử, thực thi từ xa nhờ lợi dụng lỗ hổng an ninh, và đăng nhập từ xa như một người dùng rồi sao chép chính nó sang."
 },
 "149": {
  "p": "Mật khẩu an toàn trong thời điểm hiện tạ",
  "e": "Theo bài giảng, mật khẩu đủ mạnh phải thỏa cả hai điều kiện: dài từ 8 ký tự trở lên, đồng thời gồm chữ hoa, chữ thường, chữ số và ký tự đặc biệt. Chỉ đủ dài hoặc chỉ đa dạng ký tự đều chưa đủ, vì mật khẩu vẫn có thể bị đoán bằng từ điển hoặc vét cạn. Chống tấn công phát lại là tính chất của giao thức xác thực, ví dụ mật khẩu một lần, không phải của bản thân chuỗi mật khẩu."
 },
 "150": {
  "p": "Các dạng phần mềm độc hại (malware) có k",
  "e": "Theo sơ đồ phân loại phần mềm độc hại của môn học, nhóm có khả năng tự nhân bản gồm virus, worm và zombie. Trojan không tự nhân bản mà dựa vào việc lừa người dùng kích hoạt; spyware cũng không tự nhân bản mà tập trung giám sát, thu thập thông tin. Vì vậy mọi tổ hợp có trojan hoặc spyware đều sai."
 },
 "151": {
  "p": "Đâu là một biện pháp phòng chống SYN Flo",
  "e": "SYN cache chỉ cấp phát không gian nhớ đầy đủ cho yêu cầu kết nối khi yêu cầu đó được xác nhận, nên bảng kết nối không bị các kết nối dở dang làm đầy. Theo ngân hàng đề, đây là biện pháp được gọi đúng tên; SYN IDS và SYN Firewalls không phải tên kỹ thuật trong bài. Lưu ý: bài giảng cũng nêu dùng Firewalls và Proxies để chống SYN floods, và SYN proxy là kỹ thuật có thật, nhưng đề chọn SYN cache."
 },
 "152": {
  "p": "Tấn công kiểu Social Engineering có thể ",
  "e": "Social Engineering dùng các kỹ thuật xã hội để thuyết phục người dùng tiết lộ thông tin truy nhập hoặc thông tin có giá trị, nên kết quả trực tiếp là thông tin nhạy cảm của người dùng bị đánh cắp. Lấy toàn bộ dữ liệu trên máy chủ, đọc cơ sở dữ liệu hay phá hỏng máy chủ đòi hỏi các bước tấn công kỹ thuật khác, không phải điều kỹ thuật lừa người dùng trực tiếp mang lại."
 },
 "153": {
  "p": "Đâu không phải là 1 cách tấn công kiểu S",
  "e": "Bản chất của Social Engineering là thuyết phục, đánh lừa để nạn nhân tự nguyện làm theo, không phải bắt buộc. Vì vậy mô tả kẻ tấn công bắt buộc người dùng truy cập vào đường dẫn giả mạo là không đúng. Ba cách còn lại đều là thủ đoạn điển hình: giả danh người có vị trí cao hơn nạn nhân, mạo nhận người được ủy quyền, và lập trang web giả để lừa lấy thông tin cá nhân, thẻ tín dụng."
 },
 "154": {
  "p": "Tìm phát biểu đúng",
  "e": "Theo bài giảng, lỗ hổng là bất kỳ điểm yếu nào trong hệ thống cho phép mối đe dọa có thể gây tác hại. Ba yếu tố cần nhớ là điểm yếu, hệ thống và mối đe dọa. Nói bất kỳ điều gì thì quá rộng, giới hạn trong mạng thì bỏ sót hệ điều hành, ứng dụng và người dùng, còn thay mối đe dọa bằng hacker thì quá hẹp vì mối đe dọa còn gồm phần mềm độc hại, tai họa thiên nhiên, hỏng hóc."
 },
 "155": {
  "p": "Để thực hiện tấn công Smurf, tin tặc phả",
  "e": "Trong tấn công Smurf, tin tặc gửi nhiều gói tin ICMP (Ping) có địa chỉ nguồn là địa chỉ máy nạn nhân đến địa chỉ quảng bá của một mạng. Các máy trong mạng đó đồng loạt trả lời về địa chỉ nguồn, tức là về nạn nhân, làm ngập lụt đường truyền. Địa chỉ đích là địa chỉ quảng bá chứ không phải nạn nhân hay router; còn nếu đặt nguồn là router thì các trả lời sẽ dồn về router."
 },
 "156": {
  "p": "Đâu không phải là cách phòng chống SYN f",
  "e": "SYN floods làm đầy bảng kết nối bằng các yêu cầu mở kết nối TCP dở dang, diễn ra trước mọi bước đăng nhập, nên mật khẩu mạnh không có tác dụng. Mật khẩu mạnh dùng để chống tấn công vào mật khẩu. Các biện pháp còn lại đều được nêu để chống SYN floods: lọc địa chỉ giả mạo, giảm thời gian chờ để xóa sớm kết nối chưa xác nhận, và dùng tường lửa, proxy đứng ra tiếp nhận kết nối trước."
 },
 "157": {
  "p": "Một trong các cách virus thường sử dụng ",
  "e": "Virus là chương trình có thể nhiễm vào các chương trình khác bằng cách sửa đổi chúng, chẳng hạn chèn mã của nó vào đầu hoặc cuối chương trình chủ. Khi chương trình bị sửa đổi chạy, virus được kích hoạt và lây tiếp. Ẩn mã và xáo trộn mã là kỹ thuật giúp virus tránh bị phát hiện, không phải cách lây nhiễm; còn thay thế hẳn chương trình không phải cơ chế lây nhiễm mà bài giảng mô tả."
 },
 "158": {
  "p": "Trojan horse là chương trình chứa ..., t",
  "e": "Trojan horse chứa mã độc và thường giả danh những chương trình có ích để lừa người dùng kích hoạt, giống tích con ngựa thành Troy. Cụm 'mã máy' không phù hợp vì mọi chương trình đã biên dịch đều gồm mã máy, không nói lên tính độc hại. Từ 'thông dụng' cũng chưa đúng ý: điều khiến người dùng tự chạy trojan là vẻ ngoài hữu ích, không nhất thiết phải là chương trình phổ biến."
 },
 "159": {
  "p": "Tìm phương án sai, Tấn công bằng bom thư",
  "e": "Bom thư là dạng tấn công DoS bằng cách chuyển một lượng lớn email đến nạn nhân. Bài giảng nêu ba cách: dùng kỹ thuật Social Engineering, khai thác lỗi trong hệ thống gửi nhận email SMTP, và lợi dụng máy chủ email cấu hình không tốt. Truyền tin TCP không phải là một cách tấn công nên theo ngân hàng đề đây là ý sai. Lưu ý: SMTP vẫn chạy trên TCP, nhưng đó chỉ là tầng vận chuyển của mọi email."
 },
 "160": {
  "p": "Một trong các mối đe dọa an toàn thông t",
  "e": "Bài giảng liệt kê các mối đe dọa thường gặp gồm phần mềm độc hại, hư hỏng phần cứng hoặc phần mềm, kẻ tấn công bên trong và bên ngoài, mất trộm thiết bị, tai họa thiên nhiên, gián điệp công nghiệp, khủng bố phá hoại. Phần mềm độc hại là khái niệm bao trùm. Phần mềm quảng cáo chỉ là một dạng cụ thể và không phải lúc nào cũng độc hại; phần mềm nghe lén, phá mã là công cụ hỗ trợ tấn công."
 },
 "161": {
  "p": "Để thực hiện tấn công DDoS, tin tặc trướ",
  "e": "Trước khi tấn công DDoS, tin tặc chiếm quyền điều khiển nhiều máy tính và cài lên đó các chương trình tấn công tự động, gọi là bot hoặc zombie; tập hợp các máy này tạo thành botnet. Trojan, worm và virus là các dạng phần mềm độc hại khác, có thể được dùng để lây nhiễm và chiếm máy, nhưng không phải tên gọi của những máy đã bị điều khiển."
 },
 "162": {
  "p": "Tấn công kiểu Social Engineering là dạng",
  "e": "Social Engineering là tấn công phi kỹ thuật: kẻ tấn công lợi dụng sự tin tưởng, thiếu cảnh giác hoặc lòng tham để thuyết phục người dùng tiết lộ thông tin truy nhập, thông tin có giá trị. Yếu tố bị khai thác vì thế là con người. Tấn công vào máy trạm, máy chủ, hệ điều hành hay ứng dụng thường dựa trên lỗ hổng kỹ thuật như tràn bộ đệm hoặc không kiểm tra đầu vào."
 },
 "163": {
  "p": "Khi một website tồn tại lỗ hổng SQL Inje",
  "e": "Tùy mức độ tinh vi, SQL Injection cho phép vượt qua xác thực, chèn, xóa, sửa đổi dữ liệu, đánh cắp thông tin trong cơ sở dữ liệu, và nghiêm trọng nhất là chiếm quyền điều khiển hệ thống. Mức này đạt được khi website còn dùng tài khoản cơ sở dữ liệu có quyền quản trị, cho phép tin tặc chạy các thủ tục như xp_cmdshell. Đánh cắp hay sửa dữ liệu và đổi giao diện gây hại ít toàn diện hơn."
 },
 "164": {
  "p": "Trong tấn công DoS, việc gửi một lượng l",
  "e": "Tấn công gây ngập lụt (Flooding attacks) là loại DoS trong đó kẻ tấn công gửi một lượng lớn yêu cầu để làm cạn kiệt tài nguyên hệ thống hoặc băng thông đường truyền. Loại DoS còn lại, tấn công logic, dựa vào lỗi phần mềm để làm dịch vụ ngừng hoạt động hoặc giảm hiệu năng, không dựa vào số lượng. SYN cache là biện pháp phòng chống SYN floods, còn sniffing là nghe lén."
 },
 "165": {
  "p": "Một trong các biện pháp hiệu quả để phòn",
  "e": "Macro virus sống trong các đoạn mã macro của tài liệu Microsoft Office, nên cấm tự động chạy macro trong Office là chặn đúng cơ chế kích hoạt của nó. Lượng tài liệu nhiễm macro virus đã giảm đáng kể từ khi Office 2010 mặc định cấm chạy macro. Microsoft Exchange là máy chủ thư, không phải nơi mở tài liệu; tường lửa và IPS/IDS giám sát lưu lượng mạng, khó ngăn macro chạy khi người dùng mở file."
 },
 "166": {
  "p": "SYN floods là kỹ thuật gây ... các gói t",
  "e": "SYN floods là kỹ thuật gây ngập lụt các gói tin mở kết nối TCP: kẻ tấn công gửi dồn dập gói SYN nhưng không xác nhận, làm bảng kết nối của máy nạn nhân đầy và người dùng hợp pháp không truy nhập được. Bản thân từ flood nghĩa là lụt. Kỹ thuật này không làm hỏng hay dừng các gói tin; địa chỉ nguồn thường bị giả mạo nhưng đó chỉ là thủ thuật kèm theo."
 },
 "167": {
  "p": "Sự khác biệt cơ bản giữa tấn công DoS và",
  "e": "DDoS là một loại DoS, khác ở phạm vi tấn công: DoS thường chỉ có một số ít máy tại một hoặc vài địa điểm, còn DDoS có thể huy động hàng ngàn đến hàng trăm ngàn máy từ nhiều nơi trên thế giới. Cả hai đều có thể làm cạn kiệt tài nguyên máy chủ lẫn gây ngập lụt đường truyền, nên các nhận định dùng từ 'chỉ' là sai. Cơ chế phức tạp hơn là hệ quả của việc dùng nhiều máy."
 },
 "168": {
  "p": "Đâu là một kỹ thuật tấn công DoS?",
  "e": "Smurf là kỹ thuật DoS gửi gói tin ICMP giả địa chỉ nguồn của nạn nhân đến địa chỉ quảng bá để các máy trong mạng đồng loạt trả lời, gây ngập lụt nạn nhân. Các kỹ thuật DoS khác gồm SYN flood, UDP flood, Teardrop, Ping of death. UDP Ping không nằm trong số này. DNS spoofing và DNS Cache Poisoning làm sai lệch kết quả phân giải tên miền để chuyển hướng người dùng, không nhằm từ chối dịch vụ."
 },
 "169": {
  "p": "Pharming là kiểu tấn công vào...",
  "e": "Theo bài giảng, pharming là kiểu tấn công vào trình duyệt người dùng: người dùng gõ địa chỉ một website nhưng trình duyệt lại mở một website độc hại khác. Kẻ tấn công thường dùng sâu, virus để điều khiển trình duyệt hoặc sửa file hosts, và cũng có thể tấn công hệ thống DNS. Máy chủ web và máy chủ cơ sở dữ liệu của trang hợp pháp không phải mục tiêu, vì người dùng bị chuyển hướng trước khi đến đó."
 },
 "170": {
  "p": "Dạng tấn công chèn mã được tin tặc sử dụ",
  "e": "Chèn mã SQL (SQL Injection) đưa mã SQL vào dữ liệu gửi đến máy chủ để được thực hiện trên máy chủ cơ sở dữ liệu, vì vậy nó nhắm thẳng vào cơ sở dữ liệu của website. XSS và chèn mã HTML đưa mã vào trang web và chạy ở trình duyệt người dùng. CSRF lợi dụng phiên đăng nhập của người dùng để gửi yêu cầu giả mạo, không phải tấn công chèn mã vào cơ sở dữ liệu."
 },
 "171": {
  "p": "Các zombie thường được tin tặc sử dụng đ",
  "e": "Các zombie thường được dùng để gửi thư rác và tấn công DDoS vào các máy chủ, website lớn. Theo ngân hàng đề, chọn DDoS vì zombie huy động đồng loạt nhiều máy ở nhiều nơi, đúng tính phân tán. Lưu ý: DDoS là một loại DoS nên nói tấn công DoS không hẳn sai, chỉ kém chính xác hơn. Tràn bộ đệm và đánh cắp dữ liệu từ máy chủ CSDL dựa vào khai thác lỗ hổng, không cần đến mạng zombie."
 },
 "172": {
  "p": "Đâu không phải là 1 kiểu tấn công thụ độ",
  "e": "Sửa đổi dữ liệu trong file làm thay đổi hệ thống, nên thuộc tấn công chủ động, cùng nhóm với sửa đổi dữ liệu trên đường truyền và giành quyền truy nhập trái phép. Tấn công thụ động thì không gây ra thay đổi trên hệ thống, tiêu biểu là nghe lén và giám sát lưu lượng trên đường truyền. Như vậy ba nội dung còn lại đều gắn với tấn công thụ động."
 },
 "173": {
  "p": "Trong tấn công DDoS phản chiếu hay gián ",
  "e": "Trong DDoS phản chiếu, zombie gửi yêu cầu giả mạo địa chỉ nguồn của nạn nhân đến nhiều máy khác trên Internet; các máy này trả lời về nạn nhân, giống như phản xạ lưu lượng, nên được gọi là Reflectors. Chúng không bị tin tặc chiếm quyền điều khiển mà chỉ phản hồi yêu cầu như bình thường. Requesters, Forwarders và Injectors không phải thuật ngữ chỉ vai trò này trong tấn công DDoS."
 },
 "174": {
  "p": "Phát biểu nào sau đây mô tả đúng nhất về",
  "e": "Smurf cần đủ hai yếu tố: địa chỉ IP nguồn trong gói tin ICMP là địa chỉ máy đích bị tấn công (nạn nhân), và gói tin được gửi đến địa chỉ quảng bá của một mạng. Nhờ đó cả mạng cùng trả lời về nạn nhân. Mô tả gửi đến tất cả các máy bỏ mất điểm mấu chốt là địa chỉ quảng bá; đặt địa chỉ quảng bá làm nguồn là đảo ngược; còn gửi gói ICMP kích thước lớn gần với Ping of death."
 },
 "175": {
  "p": "Zombie là một chương trình được thiết kế",
  "e": "Theo bài giảng, zombie là chương trình được thiết kế để giành quyền kiểm soát một máy tính có kết nối Internet, và sử dụng máy tính bị kiểm soát để tấn công các hệ thống khác. Vế sau của câu nhắc lại máy tính bị kiểm soát, nên chỗ trống đầu phải là kiểm soát, không phải xâm nhập. Mục đích của zombie là gửi thư rác và tấn công DDoS, không phải nghe lén."
 },
 "176": {
  "p": "Tìm phát biểu sai trong các phát biểu sa",
  "e": "Ở giai đoạn phát tán, virus cài một bản sao của nó vào các chương trình khác, tức là nhân bản và lây nhiễm; nói virus kiểm soát những chương trình đã tiếp xúc là sai. Các mô tả còn lại khớp với vòng đời virus: nằm im là chưa được kích hoạt và chờ một sự kiện, kích hoạt là chuẩn bị thực thi các tác vụ định sẵn, thực hiện là chạy các tác vụ, có thể vô hại hoặc xóa dữ liệu."
 },
 "177": {
  "p": "Chọn phát biểu đúng về logic bomb:",
  "e": "Bom logic thường được nhúng vào các chương trình bình thường và thường hẹn giờ để phát nổ trong một số điều kiện cụ thể, như đến một ngày nào đó hoặc khi một file xuất hiện hay biến mất. Nói nó có sẵn trong chương trình hoặc được nhúng vào chương trình đặc trưng là sai. Phát biểu chỉ nêu việc nhúng vào chương trình bình thường không sai nhưng thiếu điều kiện phát nổ, nên đề chọn phát biểu đầy đủ hơn."
 },
 "178": {
  "p": "Tại sao việc sử dụng thủ tục cơ sở dữ li",
  "e": "Chèn mã SQL xảy ra khi dữ liệu người dùng bị ghép trực tiếp vào câu lệnh SQL. Với thủ tục, câu lệnh được viết sẵn trong cơ sở dữ liệu còn dữ liệu truyền vào qua tham số, nên dữ liệu tách khỏi mã và không bị hiểu thành lệnh. Chạy nhanh hơn là ưu điểm thật nhưng không liên quan đến bảo mật; thủ tục cũng không tự cấm chèn mã, vì vậy vẫn cần hạn chế SQL động bên trong thủ tục."
 },
 "179": {
  "p": "Macro viruses là loại viruses thường lây",
  "e": "Macro virus lây nhiễm vào các file tài liệu của bộ Microsoft Office, nhờ tính năng tạo và thực hiện các đoạn mã macro viết bằng Visual Basic for Applications (VBA). Theo bài giảng, Open Office không hỗ trợ VBA nên không bị ảnh hưởng. Microsoft Exchange là máy chủ thư và Microsoft SQL là hệ quản trị cơ sở dữ liệu, không phải bộ ứng dụng văn phòng tạo tài liệu chứa macro."
 },
 "180": {
  "p": "Kỹ thuật tấn công SYN Floods khai thác đ",
  "e": "Khi mở kết nối TCP, hai bên trao đổi SYN, SYN-ACK rồi ACK, gọi là bắt tay 3 bước. SYN floods gửi hàng loạt SYN nhưng không gửi xác nhận cuối, buộc máy nạn nhân giữ các kết nối dở dang cho đến khi bảng kết nối đầy. TCP không dùng bắt tay 2 bước. Tấn công diễn ra khi thiết lập kết nối, trước giai đoạn truyền dữ liệu, và không liên quan đến xác thực người dùng."
 },
 "181": {
  "p": "Đặc trưng cơ bản khác biệt của worm với ",
  "e": "Virus cần nhiễm vào chương trình khác và thường nhờ người dùng kích hoạt, còn sâu tự lây nhiễm từ máy này sang máy khác mà không cần chương trình chủ hay sự trợ giúp của người dùng. Đây là khác biệt về bản chất. Lây lan nhanh bằng nhiều phương pháp cũng gặp ở virus, chẳng hạn email virus; mức độ phá hoại và khả năng chiếm quyền điều khiển tùy từng mẫu mã độc nên không dùng để phân biệt."
 },
 "182": {
  "p": "Điểm khác biệt của Reflective DDoS so vớ",
  "e": "Ở Reflective DDoS, các zombie không trực tiếp tấn công mà gửi một lượng lớn yêu cầu giả mạo, với địa chỉ nguồn là địa chỉ máy nạn nhân, đến một số lớn các máy khác (Reflectors). Các máy này trả lời về nạn nhân và gây ngập lụt. Zombie tấn công trực tiếp là đặc điểm của DDoS thông thường; phạm vi lớn và lượng lớn yêu cầu kết nối giả mạo là đặc điểm chung của DDoS nên không phải điểm khác biệt."
 },
 "183": {
  "p": "Trong dạng tấn công vào mật khẩu dựa trê",
  "e": "Người dùng có xu hướng chọn các từ đơn giản, dễ nhớ làm mật khẩu, nên trong tấn công dựa trên từ điển kẻ tấn công thử lần lượt các từ có tần suất sử dụng cao làm mật khẩu. Thử mọi tổ hợp ký tự là tấn công vét cạn, còn lắng nghe trên đường truyền là nghe lén. Nói tìm mật khẩu trong từ điển là chưa đúng cơ chế: kẻ tấn công phải thử từng từ, không phải tra ra sẵn mật khẩu của người dùng."
 },
 "184": {
  "p": "E-mail virus lây nhiễm bằng cách tự động",
  "e": "E-mail virus tự động gửi một bản sao của nó dưới dạng file đính kèm đến tất cả các địa chỉ email trong sổ địa chỉ của người dùng trên máy bị lây nhiễm. Vì thư đến từ người quen nên người nhận dễ mở, khiến virus lan rất nhanh. Danh bạ của cơ quan, cơ sở dữ liệu khách hàng hay cơ sở dữ liệu người dùng thường nằm ở hệ thống khác, không phải nguồn địa chỉ mà loại virus này dựa vào."
 },
 "185": {
  "p": "Đâu không phải là mối quan hệ giữa mối đ",
  "e": "Mối quan hệ đúng là: không thể triệt tiêu hết các mối đe dọa, nhưng có thể giảm thiểu các lỗ hổng để giảm khả năng bị tấn công. Phát biểu nói không triệt tiêu được lỗ hổng nhưng giảm thiểu được mối đe dọa đã đảo ngược hai khái niệm nên là ý cần chọn. Các ý khác đều đúng: mối đe dọa thường khai thác lỗ hổng đã biết, và khi có lỗ hổng thì mối đe dọa có khả năng trở thành hiện thực."
 },
 "186": {
  "p": "Tấn công dựa trên từ điển là:",
  "e": "Tấn công dựa trên từ điển khai thác thói quen chọn các từ đơn giản, dễ nhớ có trong từ điển làm mật khẩu: kẻ tấn công thử những từ hay được dùng nhất. Thử tất cả các khả năng là tấn công vét cạn, còn nghe trộm là một cách đánh cắp mật khẩu khác. Theo ngân hàng đề, cách nói sử dụng từ điển để đánh cắp mật khẩu quá chung chung; nó không hẳn sai nhưng không nêu được điểm yếu bị khai thác."
 },
 "187": {
  "p": "Đâu không phải là 1 dạng tấn công",
  "e": "Tràn bộ đệm là một dạng lỗi lập trình, tức lỗ hổng trong hệ điều hành và phần mềm ứng dụng, chứ bản thân nó không phải một dạng tấn công. Social Engineering, từ chối dịch vụ và giả mạo địa chỉ đều nằm trong danh sách các dạng tấn công điển hình. Lưu ý: tin tặc có thể khai thác lỗi này, khi đó gọi là tấn công lợi dụng lỗi tràn bộ đệm, thuộc nhóm tấn công bằng mã độc."
 },
 "188": {
  "p": "Dạng tấn công gây ngắt quãng dịch vụ hoặ",
  "e": "Interruptions (gây ngắt quãng) làm ngắt kênh truyền thông, ngăn cản việc truyền dữ liệu khiến người dùng bình thường không sử dụng được dịch vụ, ảnh hưởng đến tính sẵn dùng. Interceptions là chặn bắt, nghe trộm và chuyển hướng thông tin để sử dụng trái phép. Modifications là sửa đổi thông tin trên đường truyền hoặc dữ liệu file. Fabrications là giả mạo thông tin để đánh lừa người dùng."
 },
 "189": {
  "p": "Kỹ thuật tấn công Smurf sử dụng giao thứ",
  "e": "Smurf dùng kiểu phát quảng bá (broadcast) có định hướng: gói tin ICMP được gửi đến địa chỉ quảng bá của một mạng để mọi máy trong đó đều nhận và cùng trả lời về nạn nhân, tạo hiệu ứng khuếch đại. Unicast chỉ gửi đến một máy, anycast gửi đến một máy gần nhất trong nhóm nên không khuếch đại được. Multicast chỉ gửi đến các máy đã tham gia nhóm, không phải cơ chế mà Smurf sử dụng."
 },
 "190": {
  "p": "Một trong các biện pháp có thể sử dụng đ",
  "e": "Tấn công người đứng giữa thành công vì kẻ tấn công chen vào giữa và mạo danh từng bên với bên kia. Chứng chỉ số giúp các bên xác thực thông tin nhận dạng của nhau, nên phát hiện được kẻ mạo danh. Chỉ mã hóa thôi chưa đủ: nếu không xác thực, hai bên có thể vô tình trao đổi khóa với chính kẻ tấn công. Tường lửa và IPS/IDS lọc, giám sát lưu lượng, không xác minh được danh tính bên đối thoại."
 },
 "191": {
  "p": "Tấn công Phishing là dạng tấn công vào:",
  "e": "Phishing là một dạng của Social Engineering, lừa người dùng để lấy thông tin cá nhân, thông tin tài khoản, thẻ tín dụng, thường qua email và trang web giả mạo ngân hàng, tổ chức tài chính. Mục tiêu bị khai thác là con người, cả người quản trị lẫn người dùng thông thường đều có thể bị lừa. Phần mềm máy chủ, hệ điều hành, ứng dụng và hệ thống mạng là mục tiêu của các tấn công khai thác lỗ hổng kỹ thuật."
 },
 "192": {
  "p": "Tấn công từ chối dịch vụ (DoS - Denial o",
  "e": "Tấn công từ chối dịch vụ là dạng tấn công cản trở người dùng hợp pháp truy nhập các tài nguyên hệ thống, tức là phá vỡ tính sẵn dùng. Nói chỉ cản trở truy nhập các file dữ liệu là quá hẹp, vì tài nguyên còn gồm dịch vụ, bộ nhớ, băng thông mạng. DoS thường làm dịch vụ quá tải hoặc ngừng hoạt động, không nhằm làm hỏng phần cứng, cũng không phải để đánh cắp dữ liệu."
 },
 "193": {
  "p": "Phishing là một dạng của loại tấn công s",
  "e": "Phishing là một dạng của tấn công Social Engineering, tức dùng kỹ thuật xã hội: kẻ tấn công giả mạo trang web hoặc email của ngân hàng, tổ chức tài chính để lừa người dùng tự cung cấp thông tin. Giả mạo địa chỉ IP nhằm đánh lừa máy và hàng rào an ninh ở tầng mạng, còn tràn bộ đệm và chèn mã khai thác lỗi phần mềm; các kỹ thuật này không dựa vào việc lừa con người."
 },
 "194": {
  "p": "Dạng tấn công giả mạo thông tin thường đ",
  "e": "Fabrications (giả mạo) là loại tấn công tạo ra thông tin giả, thường để đánh lừa người dùng thông thường. Ba loại còn lại có bản chất khác: Interceptions là nghe trộm và chuyển hướng thông tin để dùng trái phép, Interruptions là gây ngắt kênh truyền thông, còn Modifications là sửa đổi thông tin có sẵn trên đường truyền hoặc dữ liệu file."
 },
 "195": {
  "p": "Tấn công từ chối dịch vụ (DoS) thường nh",
  "e": "Tấn công DoS nhằm cản trở người dùng hợp pháp truy nhập tài nguyên hệ thống. Cách làm phổ biến là gửi một lượng lớn yêu cầu gây cạn kiệt tài nguyên hoặc băng thông, khiến hệ thống quá tải và không thể phục vụ. DoS nhắm vào tính sẵn dùng, còn đánh cắp dữ liệu, xóa file hệ thống hay phá hoại phần cứng không phải mục tiêu của dạng tấn công này."
 },
 "196": {
  "p": "Các nguy cơ đe dọa an toàn thông tin có ",
  "e": "Các mối đe dọa thường gặp gồm phần mềm độc hại, kẻ tấn công ở bên trong và kẻ tấn công ở bên ngoài, ngoài ra còn có hư hỏng thiết bị, mất trộm, thiên tai… Vì vậy tin tặc, người dùng nội bộ và phần mềm độc hại đều là nguồn gây nguy cơ. Nếu chỉ chọn một nguồn thì sẽ bỏ sót các nguồn còn lại."
 },
 "197": {
  "p": "Lỗ hổng an ninh trong một hệ thống là:",
  "e": "Lỗ hổng là bất kỳ điểm yếu nào trong hệ thống cho phép mối đe dọa có thể gây tác hại, nên dấu hiệu quyết định là khả năng bị khai thác. Nói mọi điểm yếu hoặc khiếm khuyết đều là lỗ hổng thì quá rộng, đó là định nghĩa của điểm yếu. Nếu chỉ tính riêng hệ điều hành hoặc riêng phần mềm ứng dụng thì lại quá hẹp, vì lỗ hổng có thể nằm ở mọi thành phần."
 },
 "198": {
  "p": "Khác biệt cơ bản giữa tấn công DoS và DD",
  "e": "DDoS khác DoS ở phạm vi tấn công. DoS thường chỉ gồm một số ít máy tại một hoặc vài địa điểm, còn DDoS có thể huy động hàng ngàn đến trăm ngàn máy từ nhiều vị trí địa lý khác nhau trên toàn cầu. Mức độ gây hại lớn hơn chỉ là hệ quả của phạm vi này. Kỹ thuật gây ngập lụt có thể giống nhau, và tần suất không phải tiêu chí phân biệt."
 },
 "199": {
  "p": "Có thể phòng chống tấn công Smurf bằng c",
  "e": "Smurf gửi lượng lớn gói tin ICMP (Ping) với địa chỉ nguồn là máy nạn nhân đến địa chỉ quảng bá của một mạng, làm các máy trong mạng đồng loạt trả lời về nạn nhân. Do đó cần cấu hình máy và router không trả lời yêu cầu ICMP hoặc yêu cầu phát quảng bá. UDP, TCP và HTTP không phải giao thức mà Smurf sử dụng, nên chặn chúng không ngăn được tấn công."
 },
 "200": {
  "p": "Khác biệt cơ bản của vi rút và sâu là:",
  "e": "Sâu có khả năng tự lây nhiễm từ máy này sang máy khác mà không cần sự trợ giúp của người dùng. Vi rút thì phải nhiễm vào chương trình khác và chỉ hoạt động khi chương trình đó được chạy, nên gán khả năng tự lây lan độc lập cho vi rút là nhầm lẫn. Mức độ phá hoại tùy từng mã độc cụ thể, không phải tiêu chí phân biệt hai loại."
 },
 "201": {
  "p": "Trojan horses là dạng phần mềm độc hại t",
  "e": "Với DAC (điều khiển truy nhập tùy chọn), người dùng có thể tự cấp quyền truy nhập các đối tượng thuộc quyền điều khiển của mình cho người khác. Trojan chạy dưới danh nghĩa nạn nhân nên lợi dụng được điều này, chẳng hạn mở các file của nạn nhân cho mọi người dùng truy nhập. Với MAC, Role-Based và Rule-Based, quyền do chính sách, vai trò hoặc luật của hệ thống quy định nên người dùng thường không tự ý cấp lại được."
 },
 "202": {
  "p": "Nguy cơ cao nhất mà một cuộc tấn công ch",
  "e": "Cả bốn hậu quả đều có thể xảy ra với chèn mã SQL, nhưng chiếm quyền điều khiển hệ thống là nghiêm trọng nhất. Khi website dùng tài khoản cơ sở dữ liệu có quyền quản trị, tin tặc có thể chạy thủ tục hệ thống như xp_cmdshell để ra lệnh cho hệ điều hành. Vượt qua xác thực, đánh cắp thông tin hay sửa xóa dữ liệu có phạm vi ảnh hưởng hẹp hơn mức kiểm soát toàn hệ thống."
 },
 "203": {
  "p": "Đâu là một kỹ thuật tấn công DoS?",
  "e": "Ping of death nằm trong danh sách các kỹ thuật tấn công DoS, cùng với SYN flood, Smurf, UDP flood, HTTP flood, Teardrop. IP spoofing là giả mạo địa chỉ IP, thường để vượt qua hàng rào kiểm soát an ninh, còn DNS spoofing là làm sai kết quả phân giải tên miền. SYN requests chỉ là gói tin mở kết nối TCP bình thường, chỉ khi gửi ngập lụt mới thành tấn công SYN flood."
 },
 "204": {
  "p": "Loại mã nguồn độc hại nào có thể được cà",
  "e": "Bom logic (logic bomb) được nhúng vào chương trình bình thường và chỉ phát nổ khi gặp điều kiện cụ thể, như đến một ngày nào đó hoặc khi một file xuất hiện hay biến mất. Trước đó nó nằm im, không gây hại. Stealth virus có đặc trưng là che giấu để tránh bị phát hiện, ngựa trojan có đặc trưng là giả danh chương trình có ích, còn sâu có đặc trưng là tự lây lan giữa các máy."
 },
 "205": {
  "p": "Dạng tấn công liên quan đến việc nghe tr",
  "e": "Interceptions (chặn bắt) liên quan đến việc nghe trộm trên đường truyền và chuyển hướng thông tin để sử dụng trái phép, đúng với mô tả trong câu hỏi. Interruptions là gây ngắt kênh truyền thông, ngăn cản việc truyền dữ liệu. Modifications là sửa đổi thông tin trên đường truyền hoặc trong file, còn Fabrications là giả mạo thông tin để đánh lừa người dùng."
 },
 "206": {
  "p": "Đâu là một nguyên nhân dẫn đến bị tấn cô",
  "e": "Khi dữ liệu đầu vào từ người dùng hoặc nguồn khác không được kiểm tra kỹ, kẻ tấn công có thể chèn mã vào dữ liệu để hệ thống thực hiện, điển hình là chèn mã SQL. Để mật khẩu ở dạng bản rõ dẫn đến nguy cơ lộ mật khẩu, không phải chèn mã. Bắt tay ba bước là thủ tục bình thường của TCP, bị SYN flood lợi dụng, còn xâm phạm bộ nhớ riêng là hành vi tấn công chứ không phải nguyên nhân."
 },
 "207": {
  "p": "Tìm phát biểu đúng trong các phát biểu s",
  "e": "Mối đe dọa là bất kỳ hành động nào có thể gây hư hại đến các tài nguyên hệ thống, gồm phần cứng, phần mềm, cơ sở dữ liệu, file, dữ liệu và hạ tầng mạng. Các phát biểu còn lại đồng nhất mối đe dọa với hành động tấn công nên không đúng, vì tấn công là khi mối đe dọa khai thác lỗ hổng. Mối đe dọa cũng có thể là sự cố vô tình như thiên tai hay hỏng thiết bị."
 },
 "208": {
  "p": "Tấn công bằng mã độc có thể gồm:",
  "e": "Tấn công bằng mã độc gồm dạng lợi dụng lỗi tràn bộ đệm (Buffer overflow) và dạng lợi dụng lỗi không kiểm tra đầu vào như chèn mã SQL (SQLi), XSS, CSRF. Phương án liệt kê đủ SQLi, XSS, CSRF và Buffer overflow vì thế đầy đủ nhất. Các phương án chỉ nêu tràn bộ đệm, chỉ nêu chèn mã SQL, hoặc chỉ nêu XSS và CSRF đều đúng một phần nhưng còn thiếu."
 },
 "209": {
  "p": "Đâu không phải là một biện pháp phòng ch",
  "e": "Cho người dùng truy nhập mọi tác vụ của hệ thống là cấp quyền quá mức, đi ngược nguyên tắc chỉ cấp quyền vừa đủ, nên không phải biện pháp phòng chống. Ba nội dung còn lại đều là biện pháp phân quyền chống chèn mã SQL: không dùng tài khoản system admin hoặc database owner để truy cập dữ liệu, chia nhóm người dùng với quyền vừa đủ, và chỉ cấp quyền thực hiện thủ tục."
 },
 "210": {
  "p": "Tấn công sửa đổi (Modification) liên qua",
  "e": "Modification (sửa đổi) là việc sửa đổi thông tin trên đường truyền hoặc sửa đổi dữ liệu file, tức là xâm phạm tính toàn vẹn. Giả mạo thông tin thuộc loại Fabrication. Ngắt kênh truyền thông thuộc loại Interruption, và tấn công từ chối dịch vụ cũng gần với loại này vì làm người dùng hợp pháp không truy nhập được tài nguyên."
 },
 "211": {
  "p": "Tấn công ngắt quãng (Interruption) thườn",
  "e": "Interruption (gây ngắt quãng) làm ngắt kênh truyền thông, qua đó ngăn cản việc truyền dữ liệu và ảnh hưởng đến tính sẵn dùng. Đánh cắp thông tin gắn với loại chặn bắt (Interception). Mất dữ liệu hay phá hoại phần mềm có thể do nguyên nhân khác như mã độc, không phải kết quả đặc trưng của việc ngắt kênh truyền."
 },
 "212": {
  "p": "Tấn công kiểu chặn bắt (Interception) là",
  "e": "Interception (chặn bắt) là nghe trộm trên đường truyền và chuyển hướng thông tin để sử dụng trái phép, tức là xâm phạm tính bí mật. Giả mạo địa chỉ IP là kỹ thuật giả mạo để đánh lừa máy nạn nhân và vượt qua kiểm soát an ninh. Sử dụng phần mềm độc hại hay chèn mã độc vào hệ thống thuộc nhóm tấn công bằng mã độc, không phải định nghĩa của chặn bắt."
 },
 "213": {
  "p": "Công cụ SQLmap thường được sử dụng để:",
  "e": "SQLmap là công cụ mã mở miễn phí viết bằng Python, cho phép kiểm tra website để tìm lỗi chèn mã SQL và cả khai thác lỗi đó để điều khiển máy chủ cơ sở dữ liệu. Công cụ này không có chức năng chặn tấn công DDoS, không tăng tốc độ xử lý dữ liệu và cũng không chẩn đoán lỗi phần cứng."
 },
 "214": {
  "p": "Một phương pháp phòng chống tấn công SYN",
  "e": "SYN flood thường dùng địa chỉ IP nguồn giả mạo để gói SYN-ACK không bao giờ đến đích, vì vậy lọc các địa chỉ giả mạo là một cách phòng chống. Tăng thời gian chờ là ngược với biện pháp đúng, vì cần giảm thời gian chờ để xóa sớm các kết nối dở dang. Giảm bộ nhớ khiến máy chủ càng dễ cạn tài nguyên, còn cấm TCP thì chính dịch vụ hợp pháp cũng ngừng hoạt động."
 },
 "215": {
  "p": "Tấn công từ chối dịch vụ (DoS) có thể gâ",
  "e": "Tấn công DoS dạng logic dựa vào lỗi phần mềm làm dịch vụ ngừng hoạt động hoặc giảm hiệu năng, còn dạng gây ngập lụt làm cạn kiệt tài nguyên hay băng thông. Cả hai đều khiến hệ thống chậm đi hoặc không phục vụ được. Đánh cắp mật khẩu, phá hoại dữ liệu và giả mạo thông tin người dùng là hậu quả của các dạng tấn công khác, không phải của DoS."
 },
 "216": {
  "p": "Tấn công mật khẩu sử dụng từ điển có thể",
  "e": "Tấn công từ điển thử các từ đơn giản, hay được dùng làm mật khẩu. Vì vậy cách phòng chống là chọn mật khẩu mạnh (từ 8 ký tự, có chữ hoa, chữ thường, chữ số và ký tự đặc biệt) và định kỳ thay đổi. Phần mềm diệt virus, mã hóa dữ liệu hay tắt dịch vụ mạng thừa đều có ích cho an toàn chung nhưng không làm mật khẩu yếu trở nên khó đoán hơn."
 },
 "217": {
  "p": "Phần mềm Sniffer có chức năng gì?",
  "e": "Sniffer là công cụ nghe lén, cho phép bắt các gói tin khi chúng được truyền trên mạng, ví dụ Tcpdump, Wireshark. Các chức năng còn lại thuộc về công cụ khác: quét lỗ hổng là của vulnerability scanner như Nessus, quét cổng dịch vụ là của port scanner như Nmap, còn ghi lại phím gõ là của keylogger."
 },
 "218": {
  "p": "Tấn công Smurf sử dụng kiểu tấn công nào",
  "e": "Smurf sử dụng kiểu phát quảng bá có định hướng để gây ngập lụt đường truyền của nạn nhân: gói ICMP mang địa chỉ nguồn của nạn nhân được gửi đến địa chỉ quảng bá, rồi cả mạng trả lời về nạn nhân. SYN flood và HTTP flood là những kỹ thuật DoS khác, dựa vào gói mở kết nối TCP và yêu cầu HTTP. SQL Injection là tấn công chèn mã, không liên quan đến Smurf."
 },
 "219": {
  "p": "Một cuộc tấn công chèn mã SQL có thể dẫn",
  "e": "Theo ngân hàng đề, hậu quả được chọn là chèn, xóa hoặc sửa đổi dữ liệu trong cơ sở dữ liệu, đúng như một hậu quả được slide liệt kê cho SQL Injection. Giả mạo địa chỉ IP thì không liên quan. Lưu ý: chèn mã SQL cũng có thể đánh cắp mật khẩu lưu trong cơ sở dữ liệu và phá hủy dữ liệu (ví dụ bằng lệnh DROP TABLE), nên nội dung được chọn chỉ là cách diễn đạt đầy đủ và sát slide nhất."
 },
 "220": {
  "p": "Tấn công mật khẩu thường sử dụng phương ",
  "e": "Tấn công vào mật khẩu có hai dạng: tấn công từ điển, thử các từ hay được dùng làm mật khẩu, và tấn công vét cạn, thử tự động các tổ hợp ký tự. Vì vậy cần chọn phương án gộp cả hai dạng này. XSS là tấn công chèn script vào trang web; nó có thể bị lợi dụng để đánh cắp thông tin tài khoản nhưng không phải phương pháp dò tìm mật khẩu."
 },
 "221": {
  "p": "Các phần mềm độc hại thường được sử dụng",
  "e": "Kẻ tấn công thường lừa người dùng tải, cài đặt và chạy các phần mềm độc hại như adware, spyware, virus và trojan. Virus lây nhiễm vào chương trình khác, trojan giả danh chương trình có ích, còn spyware bí mật thu thập thông tin nhạy cảm. Cả ba đều được dùng trong các cuộc tấn công nên phương án bao gồm tất cả là đầy đủ."
 },
 "222": {
  "p": "Công cụ nghe lén (Sniffer) thường được s",
  "e": "Tấn công nghe trộm (Sniffing/Eavesdropping) dùng thiết bị phần cứng hoặc phần mềm lắng nghe trên card mạng, hub, switch hay router để bắt gói tin, và đó chính là chức năng của sniffer. Sniffer có thể giúp lộ mật khẩu truyền ở dạng rõ, nhưng tấn công mật khẩu điển hình là từ điển và vét cạn. Từ chối dịch vụ dựa vào gây ngập lụt hoặc lỗi phần mềm, còn XSS dựa vào chèn script."
 },
 "223": {
  "p": "Một trong các dạng tấn công phổ biến là:",
  "e": "Theo ngân hàng đề, tấn công bằng bom thư, tấn công vật lý và tấn công mật khẩu đều được coi là dạng tấn công phổ biến nên chọn phương án bao gồm tất cả. Bom thư và tấn công vào mật khẩu nằm trong danh sách các dạng tấn công thường gặp của slide. Lưu ý: danh sách đó không có tấn công vật lý, nhưng vì hai dạng kia đều đúng nên phương án gộp vẫn hợp lý nhất."
 },
 "224": {
  "p": "Tấn công DDoS là dạng tấn công:",
  "e": "DDoS viết tắt của Distributed Denial of Service, nghĩa là từ chối dịch vụ phân tán (có phân phối). Kẻ tấn công điều khiển rất nhiều máy ở nhiều nơi cùng gửi yêu cầu gây ngập lụt nạn nhân. Yêu cầu trong DDoS có thể mang địa chỉ giả, nhưng mục đích là làm nạn nhân quá tải, không phải giả mạo thông tin, sửa đổi dữ liệu hay tấn công vật lý."
 },
 "225": {
  "p": "Một trong các công cụ hỗ trợ tấn công là",
  "e": "Nessus Vulnerability Scanner là công cụ quét hệ thống để tìm lỗ hổng, điểm yếu. Người quản trị dùng nó để khắc phục, còn kẻ tấn công có thể dùng kết quả quét để chọn dạng tấn công dễ thành công nhất, nên công cụ quét lỗ hổng được xếp vào nhóm hỗ trợ tấn công. SQL Server là hệ quản trị cơ sở dữ liệu, Google Chrome là trình duyệt, Microsoft Word là phần mềm soạn thảo."
 },
 "226": {
  "p": "Các kỹ thuật phòng chống tấn công DDoS b",
  "e": "Theo ngân hàng đề, hai biện pháp được chọn là lọc địa chỉ IP giả mạo và sử dụng tường lửa, proxy. Slide nêu chúng trong phần phòng chống SYN floods, và chúng cũng có ích trước DDoS vì giúp nhận dạng, loại bớt yêu cầu giả mạo. Lưu ý: tăng băng thông trên thực tế cũng giúp giảm nhẹ tác động, nhưng không loại bỏ được lưu lượng tấn công nên đề không chọn."
 },
 "227": {
  "p": "Tấn công giả mạo (Fabrication) thường nh",
  "e": "Fabrication (giả mạo) tạo ra thông tin giả, thường nhằm đánh lừa người dùng thông thường. Nghe trộm trên đường truyền là đặc trưng của Interception (chặn bắt), còn ngắt kênh truyền thông là đặc trưng của Interruption (gây ngắt quãng). Phá hoại hệ thống mạng là cách nói chung về hậu quả, không phải mục đích đặc trưng của tấn công giả mạo."
 },
 "228": {
  "p": "Mối đe dọa (Threat) là gì?",
  "e": "Mối đe dọa là bất kỳ hành động nào có thể gây hư hại đến các tài nguyên hệ thống. Lỗ hổng và điểm yếu là khái niệm khác: chúng tồn tại sẵn trong hệ thống và bị mối đe dọa khai thác. Một cuộc tấn công cũng không đồng nghĩa với mối đe dọa, vì tấn công là sự kết hợp của mối đe dọa và lỗ hổng."
 },
 "229": {
  "p": "Đâu là một biện pháp hiệu quả để hạn chế",
  "e": "Để ngăn mã độc lây nhiễm vào hệ thống, cần luôn cập nhật hệ thống nhằm hạn chế lỗi phần mềm mà mã độc có thể khai thác, kết hợp kiểm soát truy nhập. Phát hiện, nhận dạng và loại bỏ là ba bước xử lý khi hệ thống đã bị nhiễm. Chúng khắc phục hậu quả chứ không hạn chế việc lây nhiễm ban đầu như câu hỏi yêu cầu."
 },
 "230": {
  "p": "Một trong các biện pháp hiệu quả để phòn",
  "e": "Trong tấn công pharming, kẻ tấn công thường cài sâu, virus hoặc phần mềm độc hại vào máy để điều khiển trình duyệt, khiến người dùng gõ đúng địa chỉ mà vẫn bị chuyển sang website độc hại. Vì vậy rà quét và loại bỏ phần mềm độc hại là biện pháp nhắm đúng nguyên nhân. Tường lửa, hệ thống phát hiện xâm nhập và rà quét lỗ hổng chỉ hỗ trợ gián tiếp, khó phát hiện việc chuyển hướng ngay trên máy người dùng."
 },
 "231": {
  "p": "Tấn công bằng bom thư (mail bombing) có ",
  "e": "Bom thư là dạng tấn công DoS gửi một lượng lớn email đến nạn nhân. Nó có thể thực hiện bằng kỹ thuật Social Engineering (kỹ thuật xã hội), hoặc bằng cách khai thác lỗi trong hệ thống gửi nhận email SMTP. Social network nghĩa là mạng xã hội, một loại dịch vụ chứ không phải kỹ thuật tấn công, còn Engineering attack và Engineering network không phải thuật ngữ chuẩn."
 },
 "232": {
  "p": "Mã của Macro viruses được viết bằng ngôn",
  "e": "Macro virus lây vào các file tài liệu Microsoft Office nhờ tính năng tạo và chạy macro. Các đoạn macro này được viết bằng Visual Basic for Applications, viết tắt là VBA. VAB chỉ là cách viết đảo chữ gây nhầm lẫn, còn C và C++ là ngôn ngữ lập trình đa dụng, không phải ngôn ngữ macro của bộ Office."
 },
 "233": {
  "p": "Đâu không phải là một phương pháp lây la",
  "e": "Slide nêu ba phương pháp lây lan của sâu: qua thư điện tử, qua khả năng thực thi từ xa và qua khả năng đăng nhập từ xa. Mạng xã hội không có trong danh sách này nên được chọn theo ngân hàng đề. Lưu ý: trên thực tế vẫn có sâu phát tán liên kết độc hại qua mạng xã hội, vì vậy hãy trả lời câu này theo cách phân loại của môn học."
 },
 "234": {
  "p": "Các loại phần mềm gián điệp (spyware) th",
  "e": "Bốn loại spyware thường gặp là system monitor (công cụ giám sát hệ thống), trojan, adware và tracking cookie (cookie theo dõi người dùng). Cracking cookie không phải tên một loại spyware, nên các phương án chứa cụm từ này đều sai. Phương án có virus cũng sai vì virus được phân loại riêng theo khả năng lây nhiễm, không thuộc bốn loại spyware."
 },
 "235": {
  "p": "Trong tấn công TCP SYN floods, gói tin x",
  "e": "Trong SYN floods, kẻ tấn công thường đặt địa chỉ IP nguồn (bên gửi) của gói SYN là địa chỉ giả mạo hoặc không có thực. Máy nạn nhân gửi SYN-ACK về đúng địa chỉ giả đó nên gói tin không bao giờ đến đích. Địa chỉ bên nhận của gói SYN phải là địa chỉ thật của nạn nhân thì tấn công mới tới nơi. Kẻ tấn công cũng không hề nhận được gói xác nhận để hủy."
 },
 "236": {
  "p": "Chiến lược tổng quát để phòng chống tấn ",
  "e": "Tấn công APT nhắm vào mục tiêu cụ thể, kiên trì tìm hiểu người dùng để tìm đường xâm nhập, nên con người là mắt xích dễ bị khai thác. Vì vậy ngoài phòng vệ nhiều lớp cần đào tạo nâng cao ý thức người dùng về an toàn thông tin. Chỉ đào tạo người quản trị là quá hẹp, nâng cấp tường lửa và IDS/IPS đã thuộc các lớp phòng vệ, còn người dùng cần ý thức cảnh giác hơn là kỹ năng bảo mật hệ thống."
 },
 "237": {
  "p": "Một trong các biện pháp phòng chống và g",
  "e": "Chèn mã SQL được thực hiện trong cơ sở dữ liệu với quyền của tài khoản mà website dùng để kết nối. Do đó cần phân quyền người dùng cơ sở dữ liệu phù hợp: không dùng tài khoản system admin hay database owner để truy cập dữ liệu, chỉ cấp quyền vừa đủ. Phân quyền người dùng hệ thống, web hay máy chủ không trực tiếp giới hạn những gì câu lệnh SQL bị chèn có thể làm."
 },
 "238": {
  "p": "Sử dụng tin nhắn trúng thưởng gửi qua mạ",
  "e": "Social engineering là tấn công dùng kỹ thuật xã hội, đánh vào lòng tham hoặc sự cả tin để lừa nạn nhân. Tin nhắn trúng thưởng đòi nộp phí trước rất giống trò lừa đảo Nigeria 4-1-9: hứa một khoản tiền lớn rồi yêu cầu chuyển phí giao dịch. Social network (mạng xã hội) ở đây chỉ là kênh gửi tin, còn Engineering attack và Engineering network không phải thuật ngữ chuẩn."
 },
 "239": {
  "p": "Một trong các đặc tính nổi bật của các z",
  "e": "Theo ngân hàng đề, điểm nổi bật của zombie/bot là khả năng thực hiện các cuộc tấn công mạng: chúng chiếm quyền kiểm soát máy tính rồi dùng máy đó tấn công các hệ thống khác, như DDoS hay gửi thư rác. Lưu ý: bot thường hành động theo lệnh của kẻ điều khiển chứ không hoàn toàn tự phát. Nhiều bot cũng tự tải mã và cập nhật, nhưng đó không phải đặc trưng được slide nhấn mạnh."
 },
 "240": {
  "p": "Các mạng zombie hay botnet thường được t",
  "e": "Botnet thường được dùng để gửi thư rác và tấn công DDoS. Thư rác thường là các email quảng cáo không mong muốn, nên gửi thư quảng bá sản phẩm chính là ứng dụng này. Gửi thư cho khách hàng là hoạt động kinh doanh bình thường, còn tấn công người đứng giữa và giả mạo địa chỉ là các dạng tấn công khác, không phải mục đích điển hình của việc xây dựng botnet."
 },
 "241": {
  "p": "Giao thức được sử dụng để gửi yêu cầu tấ",
  "e": "Smurf gửi lượng lớn gói tin ICMP (Ping) với địa chỉ nguồn là máy nạn nhân đến địa chỉ quảng bá của một mạng, để các máy trong mạng cùng trả lời về nạn nhân. ICPM và IPMC chỉ là cách viết đảo chữ, không phải giao thức được dùng ở đây. SMTP là giao thức gửi thư điện tử, liên quan đến tấn công bom thư chứ không phải Smurf."
 },
 "242": {
  "p": "Không nên sử dụng nhiều hơn 1 phần mềm q",
  "e": "Hai phần mềm quét thời gian thực cùng can thiệp vào hoạt động truy nhập file nên dễ xung đột: tranh nhau quét, khóa file của nhau hoặc nhận nhầm nhau là mã độc, gây treo hay lỗi hệ thống. Chúng không cố ý tấn công lẫn nhau và cũng không hẳn là không thể hoạt động. Lưu ý: việc chiếm nhiều tài nguyên cũng có thật, nhưng ngân hàng đề coi xung đột là lý do chính."
 },
 "243": {
  "p": "Hậu quả chính của việc nhiễm worm trên h",
  "e": "Sâu tự lây lan từ máy này sang máy khác và dùng máy đã nhiễm làm bàn đạp tấn công tiếp. Quá trình tự sao chép, quét và phát tán liên tục tiêu tốn tài nguyên máy và băng thông, làm chậm mạng hoặc hệ thống. Mã hóa dữ liệu để đòi tiền chuộc là đặc trưng của ransomware. Việc chỉ hiện thông báo phiền phức hoặc làm tê liệt hệ điều hành ngay lập tức không phải hậu quả điển hình của sâu."
 },
 "244": {
  "p": "Dấu hiệu nào sau đây có thể cho thấy máy",
  "e": "Mã độc chạy ngầm chiếm bộ xử lý, bộ nhớ và băng thông, nên máy chậm hơn đáng kể so với trước là một dấu hiệu đáng ngờ, dù cần kiểm tra thêm vì còn nguyên nhân khác. Chỉ khởi động được khi cắm điện thường là do pin hoặc nguồn. Ứng dụng tự cập nhật và thông báo cập nhật hệ điều hành là các chức năng bình thường của phần mềm hiện nay."
 },
 "245": {
  "p": "Mã độc worm lây lan chủ yếu qua phương t",
  "e": "Các sâu trên mạng dùng kết nối mạng để lây từ máy này sang máy khác, thường bằng cách lợi dụng lỗ hổng an ninh của hệ điều hành, dịch vụ hoặc ứng dụng, ví dụ Code Red khai thác lỗi tràn bộ đệm của MS IIS. Phần mềm không hợp pháp và USB có thể mang mã độc nhưng không phải con đường chủ yếu của sâu. Cáp mạng chỉ là môi trường truyền dẫn, bản thân nó không làm sâu lây lan."
 },
 "246": {
  "p": "Cách phòng chống hiệu quả nhất đối với t",
  "e": "Social Engineering khai thác con người: thuyết phục hoặc lừa người dùng tiết lộ thông tin truy nhập và thông tin có giá trị. Vì vậy biện pháp hiệu quả nhất là huấn luyện, nâng cao nhận thức để người dùng nhận ra thủ đoạn lừa đảo. Cập nhật phần mềm và tường lửa chỉ xử lý điểm yếu kỹ thuật, còn dùng phần mềm mã nguồn mở không ngăn được việc người dùng bị lừa."
 },
 "247": {
  "p": "Nguyên nhân chính dẫn đến lỗ hổng SQL In",
  "e": "SQL Injection xảy ra khi dữ liệu đầu vào từ người dùng không được kiểm tra hoặc kiểm tra không kỹ, rồi được ghép trực tiếp vào câu lệnh SQL động, khiến dữ liệu bị thực hiện như mã lệnh. Mã hóa dữ liệu sai cách ảnh hưởng đến tính bí mật, mật khẩu yếu dẫn đến tấn công từ điển hoặc vét cạn, còn hệ điều hành không cập nhật tạo ra loại lỗ hổng khác."
 },
 "248": {
  "p": "Đặc tính nào sau đây không thuộc chức nă",
  "e": "Theo slide, mã hóa có thể đảm bảo bốn thuộc tính an toàn của thông tin: bí mật, toàn vẹn, xác thực và không thể chối bỏ. Bảo mật (giữ bí mật), toàn vẹn và không chối từ đều nằm trong nhóm này. Hiệu quả chỉ nói về tốc độ, chi phí thực hiện, tức là gần với tiêu chí hiệu năng khi đánh giá một hệ mã hóa, không phải một chức năng bảo mật."
 },
 "249": {
  "p": "Số lượng thao tác trong mỗi vòng xử lý c",
  "e": "Quá trình xử lý mỗi khối 512 bit của MD5 gồm 4 vòng, mỗi vòng gồm 16 thao tác tương tự nhau, tổng cộng 4 x 16 = 64 thao tác. Mỗi thao tác gồm hàm phi tuyến F (mỗi vòng dùng một hàm khác nhau), cộng modulo và quay trái. Con số 16 cũng khớp với việc khối 512 bit được chia thành 16 từ 32 bit; các giá trị 12, 14, 18 không ứng với cấu trúc này."
 },
 "250": {
  "p": "Số lượng vòng lặp chính thực hiện xáo tr",
  "e": "Với mỗi khối 64 bit, DES thực hiện hoán vị khởi tạo (IP), sau đó là 16 vòng lặp chính xáo trộn dữ liệu theo hàm Feistel (F), rồi hoán vị kết thúc (FP). Vì vậy từ khóa chính phải sinh ra đúng 16 khóa phụ 48 bit, mỗi vòng dùng một khóa. Con số 14 dễ gây nhầm vì đó là số vòng của AES với khóa 256 bit; 18 và 20 không phải số vòng của DES."
 },
 "251": {
  "p": "Một trong các ứng dụng phổ biến của các ",
  "e": "Checksum là chuỗi kiểm tra lỗi: bên gửi tính giá trị băm của dữ liệu, bên nhận tính lại và so sánh để phát hiện dữ liệu bị thay đổi. Slide nêu tạo chuỗi kiểm tra lỗi (Checksum) là một ứng dụng của MD5, bên cạnh đảm bảo toàn vẹn thông điệp và mã hóa mật khẩu. CheckNum, CheckError và CheckTotal không phải thuật ngữ chuẩn trong lĩnh vực này."
 },
 "252": {
  "p": "Trật tự các khâu xử lý trong các vòng lặ",
  "e": "Mỗi vòng lặp chính của AES lần lượt gồm: SubBytes (thay thế từng byte theo bảng S-box), ShiftRows (dịch vòng các dòng), MixColumns (trộn các cột) và AddRoundKey (XOR với khóa phụ). Các trật tự bắt đầu bằng AddRoundKey hoặc đặt MixColumns trước ShiftRows đều sai. Lưu ý AddRoundKey đứng riêng ở vòng khởi tạo, còn vòng cuối thì bỏ bước MixColumns."
 },
 "253": {
  "p": "Trong hệ thống Kerberos gồm 3 thực thể: ",
  "e": "Kerberos là dịch vụ xác thực dựa trên bên thứ ba tin cậy T. Mục đích cuối cùng là để client A chứng minh được thông tin nhận dạng của mình với máy chủ ứng dụng B, đồng thời A và B có chung một khóa phiên do T cấp. Việc T xác thực A chỉ là một bước trung gian, còn T xác thực B hay xác thực cả hai bên không mô tả đúng mục tiêu của hệ thống."
 },
 "254": {
  "p": "Thám mã là hành động:",
  "e": "Theo slide, phá mã hay thám mã (cryptanalysis) là quá trình giải mã thông điệp đã bị mã hóa mà không cần có trước thông tin về giải thuật mã hóa và khóa mã. Giải mã dữ liệu để kiểm tra là việc của người có khóa hợp lệ. Mã hóa dữ liệu để gửi đi và kiểm tra tính toàn vẹn của bản mã là các thao tác bảo vệ thông tin, không phải phá mã."
 },
 "255": {
  "p": "Các yếu tố ảnh hưởng đến quá trình mã ho",
  "e": "Theo ngân hàng đề, yếu tố ảnh hưởng là thuật toán mã hóa, giải mã và tính an toàn của kênh truyền: thuật toán quyết định cách tạo bản mã, còn kênh truyền liên quan tới việc trao đổi khóa và bản mã. Thời gian thực hiện hay việc mã hóa khối, mở rộng số bit chỉ là đặc điểm hiệu năng hoặc kỹ thuật cụ thể. Lưu ý: câu hỏi khá mơ hồ và slide không có danh sách này, nên cần nhớ theo đề."
 },
 "256": {
  "p": "Trong 3-DES, tổng kích thước bộ khóa khi",
  "e": "3-DES dùng bộ ba khóa K1, K2, K3, mỗi khóa có kích thước hiệu dụng 56 bit. Khi K1 = K2 = K3 thì thực chất chỉ có một khóa độc lập nên tổng kích thước là 56 bit. Giá trị 112 bit ứng với trường hợp K1, K2 độc lập và K3 = K1, còn ba khóa độc lập cho 168 bit. Giá trị 64 là kích thước khóa DES tính cả 8 bit kiểm tra chẵn lẻ."
 },
 "257": {
  "p": "Nội dung cần đảm bảo khi phân phối khóa ",
  "e": "Khóa công khai không cần giữ bí mật, nhưng khi phân phối phải đảm bảo hai điều: khóa không bị sửa đổi hay thay thế trên đường truyền (tính toàn vẹn) và biết chắc khóa thuộc về ai (chủ thể xác định). Nếu thiếu một trong hai, kẻ tấn công có thể tráo khóa của mình vào để giả mạo. Đây chính là lý do cần chứng chỉ số do CA ký, liên kết khóa công khai với thông tin nhận dạng của chủ thể."
 },
 "258": {
  "p": "Như nào được gọi là mã hóa khóa công kha",
  "e": "Mã hóa khóa công khai dùng một cặp khóa: khóa công khai để mã hóa và khóa riêng (bí mật) để giải mã, nhờ đó ai cũng gửi được bản mã nhưng chỉ chủ khóa đọc được. Nếu mã hóa bằng khóa bí mật rồi giải mã bằng khóa công khai thì ai cũng đọc được, cách này chỉ hợp với chữ ký số. Dùng một khóa cho cả hai khâu là đặc điểm của mã hóa khóa đối xứng."
 },
 "259": {
  "p": "Như thế nào được gọi là Key?",
  "e": "Theo slide, khóa hay chìa (Key) là một chuỗi được sử dụng trong giải thuật mã hóa và giải mã. Giải thuật để mã hóa và giải mã thông tin là định nghĩa của bộ mã hóa (Cipher). Bản rõ và bản mã là dữ liệu trước và sau khi mã hóa, còn cách nói bộ khóa và chìa để giải mã không phải là định nghĩa vì khóa dùng cho cả hai khâu."
 },
 "260": {
  "p": "Thành phần nào trong PKI thực hiện chức ",
  "e": "Trong PKI, Validation Authority (VA) là cơ quan xác nhận thông tin nhận dạng của người dùng thay mặt CA, nên đúng với vai trò đại diện xác nhận. Certificate Authority (CA) là cơ quan cấp và kiểm tra chứng chỉ số. Registration Authority (RA) kiểm tra thông tin nhận dạng của người dùng theo yêu cầu của CA, còn Certificate Management System là hệ thống quản lý chứng chỉ."
 },
 "261": {
  "p": "Trong hệ mật mã RSA, quan hệ toán học gi",
  "e": "Khi sinh khóa RSA, e được chọn sao cho 1 < e < Phi(n) và gcd(e, Phi(n)) = 1, tức e và Phi(n) là hai số nguyên tố cùng nhau. Điều kiện này bảo đảm tồn tại d sao cho (d x e) mod Phi(n) = 1. Khái niệm modulo nghịch đảo của e là nói về khóa riêng d chứ không phải Phi(n). Ví dụ p = 3, q = 11 thì Phi(n) = 20 và có thể chọn e = 7."
 },
 "262": {
  "p": "Khâu nào thực hiện nhiệm vụ chọn 48 bit ",
  "e": "Khi tạo khóa phụ của DES, hai nửa 28 bit sau khi quay trái được ghép lại thành 56 bit, rồi PC2 (Permuted Choice 2) chọn ra 48 bit làm khóa phụ. PC1 thực hiện trước đó, chọn 56 bit từ khóa 64 bit ban đầu. Expansion cũng cho ra 48 bit nhưng là mở rộng 32 bit dữ liệu trong hàm F, còn Substitution là bước thay thế qua các hộp S."
 },
 "263": {
  "p": "Bước ShiftRows trong AES thực hiện điều ",
  "e": "ShiftRows là bước đổi chỗ: các dòng của ma trận state được dịch vòng sang trái theo chu kỳ, riêng dòng đầu giữ nguyên. Thay thế từng byte bằng S-box là việc của SubBytes. Trộn dữ liệu trong từng cột, tương đương với nhân cột với một ma trận cố định, là việc của MixColumns, nên các mô tả liên quan đến cột không phù hợp."
 },
 "264": {
  "p": "Ưu điểm của kỹ thuật mã hóa khóa công kh",
  "e": "Theo ngân hàng đề, ưu điểm chính là trao đổi khóa dễ dàng hơn, vì khóa mã hóa là khóa công khai nên không cần kênh bí mật để chuyển khóa. Chi phí tính toán của mã hóa khóa công khai cao hơn do khóa lớn, và slide ghi cả hai loại đều có độ an toàn cao nên không thể nói nó an toàn hơn. Lưu ý: slide cũng nêu loại này thuận lợi trong quản lý khóa, nên ý quản lý dễ dàng hơn không hẳn sai."
 },
 "265": {
  "p": "Số vòng lặp chuyển đổi cần thực hiện để ",
  "e": "Kích thước khóa quyết định số vòng lặp chuyển đổi của AES: khóa 128 bit dùng 10 vòng, khóa 192 bit dùng 12 vòng và khóa 256 bit dùng 14 vòng. Vì vậy với khóa 256 bit cần 14 vòng. Con số 12 là của khóa 192 bit, 16 là số vòng của DES, còn 18 không ứng với cấu hình AES nào."
 },
 "266": {
  "p": "Không gian khóa là gì?",
  "e": "Không gian khóa (Keyspace) là tổng số khóa có thể có của một hệ mã hóa, ví dụ khóa dài 64 bit thì không gian khóa là 2 mũ 64. Không gian khóa càng lớn thì tấn công vét cạn càng khó. Khái niệm này không phải nơi lưu giữ khóa, cũng không chỉ đếm riêng khóa bí mật hay khóa công khai."
 },
 "267": {
  "p": "Chữ ký số và chứng chỉ số/MAC không đảm ",
  "e": "Chữ ký số và chứng chỉ số giúp đảm bảo tính toàn vẹn, xác thực và không chối bỏ, MAC giúp đảm bảo toàn vẹn và xác thực, còn tính bí mật do mã hóa đảm nhiệm. Khi ký, thông điệp gốc được gửi kèm chữ ký ở dạng đọc được, nên người ngoài vẫn xem được nội dung. Muốn giữ bí mật phải mã hóa thêm thông điệp. Lưu ý MAC dùng khóa chung nên riêng nó không chống chối bỏ."
 },
 "268": {
  "p": "Số lượng vòng lặp chuyển đổi cần thực hi",
  "e": "Số vòng lặp của AES phụ thuộc kích thước khóa: 10 vòng với khóa 128 bit, 12 vòng với khóa 192 bit và 14 vòng với khóa 256 bit. Vì đề hỏi khóa 128 bit nên cần 10 vòng. Con số 16 là số vòng lặp chính của DES, không phải của AES. Mẹo nhớ: khóa tăng thêm 64 bit thì số vòng tăng thêm 2."
 },
 "269": {
  "p": "Thuật giải MD5 cho ta một giá trị băm có",
  "e": "Chuỗi đầu ra của MD5 luôn dài 128 bit (16 byte), thường được biểu diễn bằng 32 chữ số hexa, bất kể thông điệp dài bao nhiêu. Giá trị 512 bit là kích thước khối dữ liệu đầu vào mà MD5 xử lý mỗi lần, rất dễ nhầm với đầu ra. Giá trị 256 bit là đầu ra của SHA256, còn 156 bit không ứng với MD5."
 },
 "270": {
  "p": "Khi sinh cặp khóa RSA, các số nguyên tố ",
  "e": "Theo slide, p và q nên có cùng độ lớn tính bằng bit và đủ lớn, vì n = p x q nên mỗi số dài khoảng một nửa n: n 1024 bit thì p, q khoảng 512 bit, n 2048 bit thì p, q khoảng 1024 bit. Nếu chỉ tăng riêng p hoặc riêng q thì số còn lại sẽ nhỏ, làm n dễ bị phân tích ra thừa số hơn."
 },
 "271": {
  "p": "Một hệ mã hóa (cryptosystem) được cấu th",
  "e": "Slide nêu một hệ mã hóa (cryptosystem) được cấu thành từ hai thành phần chính: phương pháp mã hóa, còn gọi là giải thuật, và một tập các khóa, còn gọi là không gian khóa. Mã hóa và giải mã là hai khâu cùng thuộc phần giải thuật nên chưa kể đến khóa. Ký số là một ứng dụng của mật mã, còn chia khối chỉ có ở mã hóa khối."
 },
 "272": {
  "p": "Phần xử lý chính của SHA1 làm việc trên ",
  "e": "Phần xử lý chính của SHA1 làm việc với state dài 160 bit, chia thành 5 từ 32 bit: 5 x 32 = 160. Đây cũng chính là kích thước giá trị băm đầu ra của SHA1. Để so sánh, state của MD5 chỉ gồm 4 từ 32 bit, tức 128 bit. Các giá trị 150, 170 và 180 đều không chia hết cho 32 nên không phù hợp."
 },
 "273": {
  "p": "Trong thủ tục phân phối khóa KTC, khóa b",
  "e": "KTC (Key Translation Center) là trung tâm chuyển đổi khóa: bên A tự tạo khóa K, mã hóa bằng khóa dài hạn dùng chung với KTC rồi gửi đi; KTC giải mã và mã hóa lại K bằng khóa dài hạn của bên B. Trung tâm lấy khóa có sẵn hoặc tự tạo khóa K là cách làm của KDC (Key Distribution Center). Bên B chỉ nhận khóa chứ không tạo ra khóa đó."
 },
 "274": {
  "p": "Hệ mật DES xử lý từng khối \"plain text\" ",
  "e": "DES là giải thuật mã hóa khối, mỗi lần xử lý một khối bản rõ dài 64 bit và cho ra khối bản mã cũng 64 bit. Các số còn lại đều xuất hiện trong DES nhưng mang nghĩa khác: 56 bit là kích thước khóa thực sử dụng, 48 bit là kích thước khóa phụ mỗi vòng, còn 32 bit là kích thước mỗi nửa khối đưa vào hàm Feistel."
 },
 "275": {
  "p": "Hầu hết định dạng chứng chỉ công cộng đư",
  "e": "X.509 là chuẩn quy định định dạng của chứng chỉ khóa công khai, gồm các trường như số nhận dạng, chủ thể, khóa công khai, thời hạn, bên cấp và chữ ký của bên cấp; nó được dùng phổ biến trong PKI và SSL/TLS. RSA là giải thuật mã hóa và ký số, PKE chỉ là cách viết tắt của mã hóa khóa công khai, còn X.508 không phải chuẩn chứng chỉ số."
 },
 "276": {
  "p": "Phát biểu nào sau đây đúng với kỹ thuật ",
  "e": "Đặc trưng của mã hóa khóa bí mật là dùng một khóa duy nhất cho cả quá trình mã hóa và giải mã. Nó không chỉ hoạt động theo khối, ví dụ RC4 là mã hóa dòng. Slide đánh giá cả mã hóa khóa bí mật và khóa công khai đều có độ an toàn cao nên không thể kết luận loại này an toàn hơn, và ưu điểm được nêu là tốc độ nhanh chứ không phải thuật toán đơn giản hơn."
 },
 "277": {
  "p": "Như thế nào là một bộ mã hóa thông tin (",
  "e": "Theo slide, một bộ mã hóa (Cipher) là một giải thuật để mã hóa và giải mã thông tin, ví dụ DES hay AES. Chuỗi dùng trong giải thuật mã hóa và giải mã là định nghĩa của khóa (Key). Bản rõ và bản mã là dữ liệu đầu vào, đầu ra của quá trình mã hóa, còn bộ khóa và chìa cũng chỉ nói về khóa chứ không phải giải thuật."
 },
 "278": {
  "p": "Trong hệ chữ ký số RSA, việc tạo chữ ký ",
  "e": "Người gửi tạo chữ ký số bằng khóa riêng của mình, vì chỉ người đó giữ khóa này nên chữ ký chứng minh được nguồn gốc thông điệp. Người nhận dùng khóa công khai của người gửi để kiểm tra chữ ký. Cặp khóa của người nhận chỉ dùng khi cần mã hóa: khóa công khai của người nhận để mã hóa và khóa riêng của người nhận để giải mã."
 },
 "279": {
  "p": "Ở hệ mật mã nào người gửi và người nhận ",
  "e": "Hệ mật mã mà người gửi và người nhận dùng cùng một khóa là hệ đối xứng, khóa này được gọi là khóa bí mật hay khóa chia sẻ. Hệ không đối xứng như RSA dùng một cặp khóa khác nhau, còn Diffie-Hellman là phương pháp trao đổi khóa chứ không phải hệ mã hóa thông điệp. Lưu ý: cụm mã hóa công khai trong đề có vẻ gõ thừa, nên hiểu đơn giản là khi mã hóa và giải mã."
 },
 "280": {
  "p": "Hàm băm là gì?",
  "e": "Hàm băm là ánh xạ chuyển dữ liệu có kích thước thay đổi về dữ liệu có kích thước cố định, chẳng hạn MD5 luôn cho 128 bit và SHA1 luôn cho 160 bit dù thông điệp dài hay ngắn. Mô tả chuyển từ kích thước cố định sang thay đổi là ngược chiều. Việc chia dữ liệu thành khối hay thành bit thuộc về mã hóa khối và mã hóa dòng, không phải định nghĩa hàm băm."
 },
 "281": {
  "p": "Chữ ký số được sử dụng cho mục đích gì?",
  "e": "Chữ ký số được tạo bằng khóa riêng của người gửi, nên khi kiểm tra thành công bằng khóa công khai tương ứng, người nhận biết thông điệp thực sự xuất phát từ người gửi đó và không bị sửa đổi. Chữ ký số không che giấu nội dung, muốn người ngoài không đọc được phải mã hóa. Cung cấp và thu hồi chứng chỉ là chức năng của hạ tầng khóa công khai (PKI)."
 },
 "282": {
  "p": "Chế độ hoạt động của mã hóa khối?",
  "e": "Slide liệt kê bốn chế độ hoạt động của mã hóa khối: ECB (Electronic Codebook), CBC (Cipher-Block Chaining), CFB (Cipher Feedback) và OFB (Output Feedback). Các danh sách còn lại đều sai vì lẫn tên giải thuật mã hóa: DES và AES là giải thuật mã hóa khối khóa đối xứng, RSA là giải thuật mã hóa khóa bất đối xứng, không phải chế độ hoạt động."
 },
 "283": {
  "p": "Hàm băm nào có kích thước đầu ra là 160 ",
  "e": "SHA-1 cho giá trị băm dài 160 bit, thường được biểu diễn bằng 40 chữ số hexa. Cả ba hàm MD2, MD4 và MD5 đều cho đầu ra 128 bit, tức 32 chữ số hexa. Có thể nhớ theo cấu trúc state: SHA-1 dùng 5 từ 32 bit (5 x 32 = 160), còn MD5 dùng 4 từ 32 bit (4 x 32 = 128)."
 },
 "284": {
  "p": "Đâu không phải tên một hàm băm?",
  "e": "Họ hàm băm MD (Message Digest) trong slide gồm MD2, MD4, MD5 và MD6, không có MD3. MD2, MD4 và MD5 đều là hàm băm thông dụng có đầu ra 128 bit, trong đó MD5 được thiết kế để thay thế MD4. Vì dãy số bị ngắt quãng giữa MD2 và MD4 nên MD3 là cái tên dễ gây nhầm trong câu hỏi này."
 },
 "285": {
  "p": "Trong quá trình xử lý thông điệp đầu vào",
  "e": "Quá trình xử lý mỗi khối 512 bit của SHA1 gồm 80 vòng, mỗi vòng thực hiện các thao tác như add, and, or, xor, rotate và mod để cập nhật state 160 bit. Các con số 60, 70 và 90 không đúng với thiết kế của SHA1. Đừng nhầm với MD5, vốn được mô tả là 4 vòng, mỗi vòng 16 thao tác, tổng cộng 64 thao tác."
 },
 "286": {
  "p": "Chữ ký số (sử dụng riêng) thường được sử",
  "e": "Theo ngân hàng đề, chữ ký số khi dùng riêng chủ yếu đảm bảo tính toàn vẹn: người nhận so sánh chuỗi băm tính lại với chuỗi băm trong chữ ký để phát hiện sửa đổi. Chữ ký số không giữ bí mật nội dung và không liên quan đến tính sẵn dùng. Lưu ý: chữ ký số cũng hỗ trợ không chối bỏ, nhưng thường cần chứng chỉ số để xác định chắc chắn chủ khóa, nên đề chọn toàn vẹn khi dùng riêng."
 },
 "287": {
  "p": "Mã hóa là gì?",
  "e": "Theo slide, mã hóa (Encryption) là hành động xáo trộn bản rõ để chuyển thành bản mã. Chiều ngược lại, từ bản mã thành bản rõ, là giải mã (Decryption). Việc người không liên quan không đọc được thông tin hay thông tin trở nên bí mật chỉ là mục đích, kết quả của mã hóa, không phải định nghĩa về bản thân hành động này."
 },
 "288": {
  "p": "Phát biểu nào sau đây về chữ ký số là ch",
  "e": "Theo ngân hàng đề và slide, chữ ký số là một chuỗi dữ liệu liên kết với một thông điệp và thực thể tạo ra thông điệp. Các phát biểu có tính bí mật sai vì chữ ký không che giấu nội dung. Theo quy trình chuẩn, khóa riêng dùng để ký lên chuỗi đại diện (giá trị băm) chứ không mã hóa cả thông điệp. Lưu ý: mô hình đơn giản có ký trực tiếp thông điệp, nên phát biểu về khóa riêng chỉ là thiếu chính xác."
 },
 "289": {
  "p": "Tính an toàn của một hệ mã hóa phụ thuộc",
  "e": "Theo nguyên lý Kerckhoff, tính an toàn của một hệ mã hóa không nên phụ thuộc vào việc giữ bí mật giải thuật mà chỉ nên phụ thuộc vào việc giữ bí mật khóa mã. Các giải thuật như DES, AES, RSA đều được công bố công khai. Bản mã được phép truyền trên kênh không an toàn, nên giữ bí mật bản mã cũng không phải là điều kiện."
 },
 "290": {
  "p": "MAC là 1 từ cấu tạo bằng những chữ đầu c",
  "e": "Trong mật mã, MAC là Message Authentication Code, tức mã xác thực thông điệp: một loại hàm băm có khóa, đầu vào gồm thông điệp và khóa, dùng để đảm bảo toàn vẹn và xác thực thông điệp. Media access control là khái niệm của mạng máy tính (địa chỉ MAC), còn Mandatory access control là mô hình điều khiển truy nhập bắt buộc. Cả hai trùng chữ viết tắt nhưng không thuộc mật mã."
 },
 "291": {
  "p": "Người nhận sử dụng khóa nào để xác thực ",
  "e": "Chữ ký số được tạo bằng khóa riêng của người ký, nên phải kiểm tra bằng khóa công khai tương ứng của chính người ký. Người nhận dùng khóa này giải mã chữ ký để lấy chuỗi đại diện, rồi so sánh với chuỗi băm tự tính từ thông điệp. Khóa riêng của người ký chỉ người đó giữ, còn cặp khóa của người nhận không liên quan đến việc kiểm tra chữ ký."
 },
 "292": {
  "p": "Thứ tự mã hóa của thuật toán 3-DES là: (",
  "e": "Giải thuật mã hóa 3-DES là ciphertext = EK3(DK2(EK1(plaintext))), tức mã hóa bằng K1, giải mã bằng K2 rồi mã hóa bằng K3. Bước giữa dùng giải mã để khi ba khóa giống nhau, 3-DES trở về đúng DES thường. Quá trình giải mã đi ngược lại: giải mã bằng K3, mã hóa bằng K2, giải mã bằng K1. Các chuỗi toàn mã hóa hoặc toàn giải mã không đúng thiết kế."
 },
 "293": {
  "p": "Sử dụng kết hợp chứng chỉ số khóa công k",
  "e": "Chứng chỉ số xác minh chủ thể thực sự của khóa công khai, nhờ đó xác thực được thực thể tham gia; chữ ký số giúp phát hiện thông tin truyền bị sửa đổi, tức đảm bảo toàn vẹn. Các lựa chọn có tính bí mật đều không phù hợp, vì cả chứng chỉ lẫn chữ ký đều không che giấu nội dung. Muốn có tính bí mật phải mã hóa thêm dữ liệu."
 },
 "294": {
  "p": "Các hệ mã hóa công khai sử dụng 1 cặp kh",
  "e": "Theo ngân hàng đề, yêu cầu đầy đủ là public key có thể công khai nhưng phải đảm bảo tính xác thực, còn private key phải giữ bí mật. Nếu không xác thực được public key, kẻ tấn công có thể tráo khóa của mình vào để giả mạo. Giữ bí mật cả hai khóa hoặc công khai private key đều sai. Lưu ý: phát biểu chỉ nói công khai public key và giữ bí mật private key cũng đúng, nhưng chưa đủ."
 },
 "295": {
  "p": "DES là viết tắt của từ nào ?",
  "e": "DES là viết tắt của Data Encryption Standard, nghĩa là chuẩn mã hóa dữ liệu: một giải thuật mã hóa khối khóa đối xứng do IBM phát triển và được thừa nhận làm chuẩn tại Mỹ. Chữ E là Encryption (mã hóa bảo mật) chứ không phải Encoding (mã hóa biểu diễn dữ liệu), còn chữ S là Standard, không phải System hay Signature. Tương tự, AES là Advanced Encryption Standard."
 },
 "296": {
  "p": "Trong hệ thống phân phối khóa sử dụng KT",
  "e": "Trong mô hình có trung tâm tin cậy, mỗi thực thể chỉ chia sẻ một khóa dài hạn với KTC nên chỉ cần lưu 1 khóa. KTC phải lưu khóa của tất cả n thực thể, tức n khóa. Lưu n-1 khóa là trường hợp các thực thể chia sẻ khóa trực tiếp từng đôi mà không có trung tâm. Khóa phiên giữa hai thực thể là khóa ngắn hạn nên không tính vào đây."
 },
 "297": {
  "p": "Đâu là một phương pháp mã hóa?",
  "e": "XOR là một trong các phương pháp mã hóa được slide giới thiệu: từng bit của bản rõ được XOR với bit tương ứng của khóa, và XOR lần nữa với cùng khóa sẽ thu lại bản rõ. AND và OR làm mất thông tin nên không khôi phục được bản rõ từ kết quả. NOT chỉ đảo bit, không dùng khóa nên ai cũng đảo ngược được."
 },
 "298": {
  "p": "Mục đích của chứng chỉ số là",
  "e": "Chứng chỉ số dùng chữ ký của bên thứ ba tin cậy (CA) để liên kết khóa công khai với thông tin nhận dạng của một thực thể, nhờ đó xác minh được chủ thể thực sự của khóa công khai. Khóa bí mật do chủ thể tự giữ, không nằm trong chứng chỉ. Xác minh chữ ký số hay tài liệu đã ký là việc của giải thuật kiểm tra chữ ký, chứng chỉ chỉ hỗ trợ gián tiếp."
 },
 "299": {
  "p": "Tìm phát biểu đúng về mã hóa khóa đối xứ",
  "e": "Mã hóa khóa đối xứng sử dụng một khóa chung duy nhất cho cả quá trình mã hóa và giải mã, nên hai bên phải chia sẻ khóa này một cách bí mật. Dùng một khóa để mã hóa và khóa khác để giải mã là mã hóa khóa công khai. Mã hóa đối xứng có cả dạng khối (DES, AES) lẫn dạng dòng (RC4), và không có cơ sở để nói nó an toàn hơn mã hóa khóa công khai."
 },
 "300": {
  "p": "Để tạo chữ kí số, chuỗi đại diện sử dụng",
  "e": "Khi ký, thông điệp được băm thành chuỗi đại diện (message digest), rồi chuỗi này được mã hóa bằng khóa riêng của người ký để tạo ra chữ ký số. Vì chỉ người ký có khóa riêng nên người khác không giả mạo được. Khóa công khai của người ký dùng ở khâu kiểm tra chữ ký, còn cặp khóa của người nhận chỉ dùng khi cần mã hóa thông điệp gửi cho họ."
 },
 "301": {
  "p": "Trong hệ mã hóa RSA, quan hệ toán học gi",
  "e": "Khóa riêng d được chọn sao cho (d x e) mod Phi(n) = 1, tức d là modulo nghịch đảo của e theo Phi(n). Quan hệ nguyên tố cùng nhau là giữa e và Phi(n), không phải giữa d và e. Ví dụ trong slide: Phi(n) = 20, e = 7 thì d = 3 vì 3 x 7 = 21, chia 20 dư 1. Nhờ quan hệ này mà giải mã khôi phục được bản rõ."
 },
 "302": {
  "p": "Các thuộc tính cơ bản của chứng chỉ số k",
  "e": "Một chứng chỉ số khóa công khai về cơ bản gồm ba thành phần: khóa công khai của chủ thể, thông tin nhận dạng của chủ thể và chữ ký số của CA để liên kết hai thông tin đó. Thiếu thông tin định danh thì không biết khóa của ai, thiếu chữ ký CA thì không ai chứng thực. Số nhận dạng và thuật toán chữ ký cũng là trường trong chứng chỉ nhưng không thay được các thành phần này."
 },
 "303": {
  "p": "Số lượng vòng xử lý trong quá trình tạo ",
  "e": "MD5 xử lý mỗi khối 512 bit của thông điệp qua 4 vòng, mỗi vòng gồm 16 thao tác tương tự nhau và dùng một hàm phi tuyến F khác nhau, tổng cộng 64 thao tác. Số vòng này cũng ứng với 4 loại hàm F của MD5. Các con số 2, 3 và 5 không đúng; cần phân biệt với SHA1, vốn được mô tả gồm 80 vòng."
 },
 "304": {
  "p": "SET là giao thức bảo mật dùng trong các ",
  "e": "SET là giao thức thanh toán điện tử an toàn bằng thẻ tín dụng, trong đó các bên cần xác thực lẫn nhau: xác thực tài khoản chủ thẻ và xác thực nhà cung cấp. Theo thiết kế của SET, khách hàng, người bán và cổng giao dịch đều dùng chứng chỉ số, nên chỉ nêu riêng một bên là chưa đủ. Điểm này khác SSL/TLS, nơi thường chỉ máy chủ bắt buộc có chứng chỉ."
 },
 "305": {
  "p": "Kích thước khóa có thể của hệ mã hóa AES",
  "e": "AES hỗ trợ ba kích thước khóa là 128, 192 và 256 bit, tương ứng với 10, 12 và 14 vòng lặp; còn kích thước khối dữ liệu luôn là 128 bit. Khóa 64 bit là của DES (thực sử dụng 56 bit) chứ không có trong AES. Các giá trị 384 và 512 bit thường gặp ở đầu ra của hàm băm họ SHA2, không phải kích thước khóa AES."
 },
 "306": {
  "p": "Trong mã hóa khóa công khai, người gửi s",
  "e": "Để chỉ người nhận đọc được thông điệp, người gửi mã hóa bằng khóa công khai của người nhận, sau đó người nhận giải mã bằng khóa riêng của mình. Người gửi không thể có khóa riêng của người nhận. Nếu dùng khóa công khai của người gửi thì người nhận không giải mã được, còn dùng khóa riêng của người gửi thì ai cũng mở được, đó là cách tạo chữ ký số."
 },
 "307": {
  "p": "Yêu cầu đảm bảo sử dụng mã hóa đối xứng",
  "e": "Mã hóa đối xứng muốn an toàn cần đủ ba yếu tố: thuật toán mã hóa tốt, một khóa bí mật chỉ người gửi và người nhận biết, và một kênh bí mật để phân phối khóa đó. Lựa chọn chỉ có thuật toán và khóa thì thiếu khâu chuyển khóa an toàn; lựa chọn chỉ có kênh truyền và khóa thì thiếu thuật toán. Vì hai mô tả này chưa đầy đủ nên không thể coi tất cả đều đúng."
 },
 "308": {
  "p": "Trong thủ tục phân phối khóa KDC, người ",
  "e": "Mỗi thực thể chia sẻ sẵn một khóa dài hạn với KDC. KDC gửi khóa phiên K cho A ở dạng đã mã hóa bằng khóa dài hạn K(AT), nên A dùng chính K(AT) để giải mã và lấy K. K(BT) là khóa dài hạn giữa B và KDC, A không biết khóa này. K không được KDC gửi trực tiếp dưới dạng rõ và cũng không do B gửi cho A."
 },
 "309": {
  "p": "Đâu là một ứng dụng của mã hóa?",
  "e": "PGP (Pretty Good Privacy) là chuẩn bảo mật ra đời năm 1991, được dùng nhiều để bảo vệ email và file. Nó kết hợp mã hóa khóa bí mật, mã hóa khóa công khai và chữ ký số để đảm bảo tính riêng tư và xác thực. PGG, GPP và PPG chỉ là các tổ hợp chữ cái gây nhiễu, không phải ứng dụng mã hóa được học trong môn này."
 },
 "310": {
  "p": "Các hộp thay thế S-Box trong giải thuật ",
  "e": "Trong hàm Feistel của DES, 48 bit sau khi trộn với khóa phụ được chia thành 8 khối 6 bit, mỗi khối đi vào một hộp S (S1–S8). Mỗi hộp S thay thế phi tuyến 6 bit vào thành 4 bit ra, nên tổng đầu ra là 8 x 4 = 32 bit. Nếu ra đủ 6 bit thì kết quả vẫn là 48 bit, không khớp với nửa khối 32 bit; còn đầu vào 4 bit hay 8 bit không khớp với 48 bit chia cho 8 hộp."
 },
 "311": {
  "p": "Một trong các điểm yếu của các hệ mã hóa",
  "e": "Mã hóa khóa công khai dùng khóa rất lớn (khoảng 1024–3072 bit) và tính toán trên số nguyên lớn nên tốc độ chậm hơn nhiều so với mã hóa khóa đối xứng. Độ an toàn của loại này được đánh giá là cao, không phải thấp. Khó quản lý và phân phối khóa là nhược điểm của mã hóa khóa đối xứng; với khóa công khai việc này lại thuận lợi vì khóa mã hóa có thể công bố."
 },
 "312": {
  "p": "Một trong các điểm yếu của các hệ mã hóa",
  "e": "Hai bên dùng chung một khóa bí mật nên phải có cách trao khóa an toàn trước khi liên lạc, và số khóa cần quản lý tăng nhanh khi có nhiều người dùng. Vì vậy quản lý và phân phối khóa là điểm yếu chính của mã hóa khóa đối xứng. Các đặc điểm còn lại không đúng: loại này có độ an toàn cao, khóa ngắn, tốc độ nhanh nên chi phí tính toán không lớn."
 },
 "313": {
  "p": "Giải thuật mã hóa AES được thiết kế dựa ",
  "e": "AES được thiết kế dựa trên mạng hoán vị-thay thế (substitution-permutation network): SubBytes làm nhiệm vụ thay thế, ShiftRows đổi chỗ các byte, rồi MixColumns trộn cột. Phép XOR chỉ là thao tác kết hợp state với khóa phụ ở bước AddRoundKey, không phải tên của kiến trúc. Vernam là một phương pháp mã hóa riêng (one-time pad), không phải nền tảng của AES."
 },
 "314": {
  "p": "Trong mã hóa đổi chỗ, văn bản gốc được x",
  "e": "Mã hóa đổi chỗ (hoán vị) giữ nguyên các ký tự hoặc bit của bản rõ, chỉ sắp xếp lại vị trí của chúng trong khối theo một quy tắc do khóa quy định. Thay từng ký tự bằng ký tự khác theo bảng là phương pháp thay thế, ví dụ mã Caesar. Mã hóa từng khối bằng thuật toán đối xứng là mô tả chung của mã hóa khối, còn chèn ký tự ngẫu nhiên không phải là đổi chỗ."
 },
 "315": {
  "p": "Một hệ mã hóa gồm các khâu nào?",
  "e": "Một hệ mã hóa gồm 2 khâu: mã hóa (encryption) chuyển bản rõ thành bản mã, và giải mã (decryption) chuyển bản mã trở lại bản rõ. Tạo khóa và phân phối khóa là công việc quản lý khóa phục vụ cho hệ mã hóa, không phải hai khâu xử lý thông tin. Các cặp chỉ có mã hóa hoặc chỉ có giải mã đi kèm tạo khóa đều thiếu một khâu."
 },
 "316": {
  "p": "Đâu là một phương pháp mã hóa:",
  "e": "Thay thế, đổi chỗ (hoán vị) và Vernam đều nằm trong danh sách các phương pháp mã hóa, bên cạnh XOR, sách/khóa chạy và hàm băm. Thay thế đổi giá trị này thành giá trị khác, đổi chỗ sắp xếp lại vị trí, còn Vernam cộng bản rõ với một tập ký tự chỉ dùng một lần (one-time pad). Vì cả ba đều đúng nên phải chọn phương án bao gồm tất cả."
 },
 "317": {
  "p": "Trong vòng mở rộng khóa (KeyExpansion) A",
  "e": "Ở bước mở rộng khóa (KeyExpansion), AES dùng thủ tục sinh khóa Rijndael (Rijndael key schedule) để tạo các khóa phụ cho từng vòng từ khóa chính. Tên gọi này xuất phát từ bộ mã Rijndael, nền tảng để xây dựng AES. Feistel là cấu trúc vòng lặp của DES, hashing là phép băm, còn LFSR (thanh ghi dịch phản hồi tuyến tính) thường dùng để sinh dòng khóa trong mã hóa dòng, không phải thủ tục sinh khóa của AES."
 },
 "318": {
  "p": "Sự khác biệt giữa trung tâm phân phối kh",
  "e": "Với KDC, trung tâm tự sinh khóa phiên rồi phân phối cho các bên, nên việc sinh khóa là tập trung. Với KTC, khóa do một bên tham gia truyền thông tạo ra, trung tâm chỉ nhận và chuyển an toàn sang bên kia, nên việc sinh khóa là phân tán. Cả hai mô hình đều cần một máy chủ tin cậy, và khác biệt này không có nghĩa là bên nào an toàn hơn."
 },
 "319": {
  "p": "Bước MixColumns (trộn cột) trong vòng lặ",
  "e": "Trong MixColumns, mỗi cột 4 byte của ma trận state được nhân với một đa thức cố định c(x), nhờ đó các byte trong cùng một cột được trộn với nhau. Bước này xử lý từng cột độc lập nên không trộn hai cột kề nhau. Nó cũng không dùng đến khóa: việc kết hợp state với khóa phụ bằng XOR thuộc về bước AddRoundKey."
 },
 "320": {
  "p": "Trong DES, bước E (Expansion) thực hiện:",
  "e": "Bước E mở rộng nửa khối 32 bit thành 48 bit bằng cách nhân đôi một nửa số bit: 16 bit được lặp lại, nên 32 + 16 = 48, vừa khớp với khóa phụ 48 bit để XOR. Nếu nhân đôi toàn bộ số bit thì sẽ được 64 bit chứ không phải 48. Bước E không chèn thêm bit 0, và hàm F chỉ làm việc với nửa khối 32 bit chứ không phải cả khối 64 bit."
 },
 "321": {
  "p": "Kích thước khối dữ liệu xử lý của giải t",
  "e": "AES xử lý dữ liệu theo khối cố định 128 bit, tương ứng ma trận state 4x4 byte (16 byte x 8 bit = 128 bit). Giá trị 64 bit là kích thước khối của DES và 3-DES, còn 160 bit là độ dài giá trị băm của SHA-1. Cần phân biệt với 192 bit: đó là một trong ba kích thước khóa của AES (128, 192, 256), không phải kích thước khối."
 },
 "322": {
  "p": "Chuẩn nào sau đây được chính phủ Mỹ sử d",
  "e": "AES được NIST công nhận năm 2001, sau cuộc thi tuyển chọn bộ mã hóa làm chuẩn mới thay cho DES, và bộ mã thắng cuộc là Rijndael. 3DES chỉ là cách áp dụng DES ba lần để tăng độ dài khóa, không phải chuẩn mới được chọn thay thế. ECC là mật mã khóa công khai trên đường cong elliptic, còn DSA là giải thuật chữ ký số chứ không dùng để mã hóa dữ liệu."
 },
 "323": {
  "p": "Đâu không phải là kỹ thuật phân phối khó",
  "e": "Trung tâm phân phối khóa (KDC) dùng để cấp khóa bí mật (khóa phiên đối xứng) cho các bên, nên không thuộc nhóm kỹ thuật phân phối khóa công khai. Ngược lại, khóa công khai có thể được phân phối bằng trao đổi điểm - điểm qua kênh tin cậy, tra cứu trực tiếp trong danh mục công cộng, hoặc lấy từ máy chủ trực tuyến tin cậy."
 },
 "324": {
  "p": "Trong 3-DES, tổng kích thước bộ khóa khi",
  "e": "3-DES dùng bộ 3 khóa DES, mỗi khóa có kích thước hiệu dụng 56 bit, nên khi cả 3 khóa độc lập thì tổng là 3 x 56 = 168 bit. Giá trị 112 bit ứng với trường hợp chỉ K1 và K2 độc lập (K3 = K1), còn 56 bit ứng với 3 khóa giống nhau. Số 192 là 3 x 64, tức tính cả các bit kiểm tra chẵn lẻ vốn không góp vào độ an toàn."
 },
 "325": {
  "p": "Kích thước khóa phụ (subkey) của DES là",
  "e": "Từ 56 bit khóa hiệu dụng, sau khi chia đôi và quay trái, bộ chọn PC2 lấy ra 48 bit làm khóa phụ cho mỗi vòng, vừa bằng 48 bit đầu ra của bước mở rộng E để XOR với nhau. Các số khác thuộc công đoạn khác: 64 bit là khóa ban đầu kể cả bit chẵn lẻ, 56 bit là khóa hiệu dụng, 28 bit là mỗi nửa khóa."
 },
 "326": {
  "p": "Thành phần của hệ chữ ký số bao gồm:",
  "e": "Một hệ chữ ký số (Digital Signature Scheme) bao gồm giải thuật tạo chữ ký số và giải thuật kiểm tra chữ ký số. Khóa riêng và khóa công khai là tham số đầu vào cho hai giải thuật này, chưa phải bản thân hệ chữ ký. Chữ ký số ghép với tài liệu tạo thành thông điệp đã ký, tức kết quả của quá trình ký, còn văn bản chỉ là dữ liệu cần ký."
 },
 "327": {
  "p": "Mã hóa khối là gì?",
  "e": "Mã hóa khối (block cipher) chia dữ liệu thành từng khối có kích thước cố định rồi mã hóa từng khối, ví dụ DES dùng khối 64 bit, AES dùng khối 128 bit. Mô tả kết hợp từng bit hoặc ký tự của dữ liệu với từng bit hoặc ký tự của khóa là mã hóa dòng (stream cipher). Các mô tả không chia nhỏ dữ liệu trái với chính ý tưởng chia khối."
 },
 "328": {
  "p": "Khi giá trị hàm băm của 2 thông điệp khá",
  "e": "Khi hai thông điệp khác nhau cho cùng một giá trị băm thì gọi là xung đột (đụng độ, collision); chữ tương tự nhau trong đề cần hiểu là trùng nhau. Tấn công ngày sinh là kỹ thuật lợi dụng xác suất để tìm ra xung đột, không phải tên của hiện tượng. Chữ ký số và khóa công khai là các khái niệm khác, không mô tả việc trùng giá trị băm."
 },
 "329": {
  "p": "Tìm phát biểu đúng về mã hóa khóa bất đố",
  "e": "Mã hóa khóa bất đối xứng dùng một cặp khóa: khóa công khai để mã hóa và khóa riêng để giải mã, nên hai quá trình dùng hai khóa khác nhau. Dùng một khóa chung cho cả mã hóa và giải mã là đặc điểm của mã hóa khóa đối xứng. Không thể nói chung rằng loại này an toàn hơn mã hóa khóa bí mật, vì độ an toàn còn tùy giải thuật và độ dài khóa; nó cũng không được định nghĩa bằng kỹ thuật mã hóa khối."
 },
 "330": {
  "p": "Trong mã hóa khóa công khai, người nhận ",
  "e": "Người gửi mã hóa bằng khóa công khai của người nhận, nên chỉ khóa riêng tương ứng của người nhận mới giải mã được. Khóa công khai của người nhận chỉ dùng để mã hóa, ai cũng biết nên không thể dùng để giải mã. Cặp khóa của người gửi phục vụ chữ ký số: khóa riêng để ký, khóa công khai để người nhận kiểm tra chữ ký."
 },
 "331": {
  "p": "Giải thuật mã hóa AES vận hành dựa trên ",
  "e": "AES vận hành trên một ma trận 4x4 byte gọi là state (trạng thái), chứa đúng một khối dữ liệu 128 bit. Các bước SubBytes, ShiftRows, MixColumns và AddRoundKey đều biến đổi ma trận này. Status, States và Stock chỉ là các từ gần giống về chữ viết để gây nhiễu, không phải thuật ngữ của AES."
 },
 "332": {
  "p": "Thứ tự giải mã của thuật toán 3-DES là: ",
  "e": "Mã hóa 3-DES có dạng E-D-E nên giải mã phải đảo ngược thành D-E-D; trong các phương án chỉ có D(K1) - E(K2) - D(K3) có dạng này. E(K1) - D(K2) - E(K3) là chiều mã hóa, còn ba phép E hoặc ba phép D liên tiếp không đúng cấu trúc. Lưu ý: theo công thức DK1(EK2(DK3(bản mã))), thứ tự thực hiện thật là giải mã bằng K3, mã hóa bằng K2, rồi giải mã bằng K1."
 },
 "333": {
  "p": "PGP đảm bảo tính xác thực thông điệp bằn",
  "e": "PGP xác thực thông điệp bằng chữ ký số: bên gửi băm thông điệp rồi ký giá trị băm bằng khóa riêng, bên nhận kiểm tra bằng khóa công khai của bên gửi. Mã hóa/giải mã thông điệp phục vụ tính bí mật. Hàm băm không khóa MDC chỉ là một bước trong quá trình ký, tự nó không chứng minh được nguồn gốc; còn MAC là cách SSL/TLS và IPSec sử dụng."
 },
 "334": {
  "p": "Độ an toàn của hệ mật mã RSA dựa trên...",
  "e": "Khóa công khai của RSA chứa n = p x q. Nếu phân tích được n ra p và q thì tính được Phi(n) và suy ra khóa riêng d, nên độ an toàn của RSA dựa trên tính khó của việc phân tích số nguyên rất lớn. Khóa kích thước lớn chỉ là điều kiện để bài toán này đủ khó, còn chi phí tính toán lớn là nhược điểm chứ không phải cơ sở an toàn."
 },
 "335": {
  "p": "Trong mã hóa dòng (Stream cipher), dữ li",
  "e": "Mã hóa dòng kết hợp từng bit hoặc từng ký tự (byte) của dữ liệu với bit hoặc ký tự tương ứng của khóa để tạo bản mã. Vì vậy chỉ nói riêng từng bit hoặc riêng từng byte đều chưa đủ. Xử lý theo từng chuỗi có kích thước cố định là cách làm của mã hóa khối, không phải mã hóa dòng."
 },
 "336": {
  "p": "Một trong các mục đích sử dụng của chứng",
  "e": "Chứng chỉ số dùng chữ ký của CA để liên kết một khóa công khai với thông tin nhận dạng của một thực thể, nhờ đó xác minh được chủ thể thực sự của khóa công khai. Điều cần biết là ai thật sự sở hữu khóa, chứ không phải người chỉ đứng danh nghĩa. Nơi cấp (CA) là bên bảo chứng được ghi trong chứng chỉ, không phải đối tượng mà chứng chỉ nhằm xác minh."
 },
 "337": {
  "p": "Số vòng lặp chuyển đổi cần thực hiện để ",
  "e": "Số vòng lặp của AES phụ thuộc vào kích thước khóa: 10 vòng với khóa 128 bit, 12 vòng với khóa 192 bit và 14 vòng với khóa 256 bit. Vì vậy khóa 192 bit ứng với 12 vòng. Con số 16 là số vòng lặp của DES, không phải của AES. Mẹo nhớ: khóa dài thêm 64 bit thì tăng thêm 2 vòng."
 },
 "338": {
  "p": "Đâu là tên viết tắt của một kỹ thuật phâ",
  "e": "KDC là viết tắt của Key Distribution Center, tức trung tâm phân phối khóa. Mỗi người dùng chia sẻ sẵn một khóa bí mật với KDC; khi hai bên cần liên lạc, KDC sinh khóa phiên và gửi an toàn cho cả hai. KCD, KDD và KCT chỉ là các cách đảo chữ gây nhiễu, không phải tên kỹ thuật phân phối khóa bí mật."
 },
 "339": {
  "p": "Thực thể nào sau đây cho phép phát hành,",
  "e": "CA (Certificate Authority) là cơ quan cấp chứng chỉ số: CA ký vào chứng chỉ, phát hành và quản lý chúng. RA chỉ kiểm tra thông tin nhận dạng của người dùng theo yêu cầu của CA, không tự cấp chứng chỉ. PKI là cả hạ tầng gồm phần cứng, phần mềm, nhân lực, chính sách và thủ tục, trong đó CA là một thực thể; còn NSA là cơ quan an ninh của Mỹ, không có vai trò này trong PKI."
 },
 "340": {
  "p": "Giao thức SSL sử dụng giao thức SSL Hand",
  "e": "SSL dùng mã hóa khóa công khai để trao đổi khóa phiên: chẳng hạn trình duyệt sinh khóa phiên, mã hóa bằng khóa công khai của máy chủ rồi gửi đi, chỉ máy chủ có khóa riêng mới giải mã được. Mã hóa khóa bí mật chỉ dùng sau đó, để mã hóa dữ liệu bằng khóa phiên đã có. Chứng chỉ số hỗ trợ bằng cách xác thực thực thể và khóa công khai, còn chữ ký số không dùng để chuyển khóa."
 },
 "341": {
  "p": "Tính an toàn của một hệ mã hóa không nên",
  "e": "Theo nguyên lý Kerckhoff, tính an toàn của một hệ mã hóa không nên phụ thuộc vào việc giữ bí mật giải thuật, mà chỉ nên phụ thuộc vào việc giữ bí mật khóa mã. Giải thuật có thể bị lộ hoặc được công bố để kiểm chứng, còn khóa thì dễ thay đổi, nên giữ bí mật khóa mã mới là điều cần dựa vào. Lưu ý: an toàn cũng không nên dựa vào việc giấu bản mã, nhưng nguyên lý này nói trực tiếp về giải thuật."
 },
 "342": {
  "p": "Kích thước khóa hiệu dụng của hệ mã hóa ",
  "e": "Khóa DES dài 64 bit nhưng chỉ thực sự sử dụng 56 bit, 8 bit còn lại dùng để kiểm tra chẵn lẻ, nên kích thước hiệu dụng là 56 bit. Giá trị 48 bit là kích thước khóa phụ của mỗi vòng. Còn 128 bit không phải khóa DES, mà là một kích thước khóa của AES. Không gian khóa nhỏ là lý do DES không còn được coi là an toàn."
 },
 "343": {
  "p": "Hai thuộc tính cơ bản quan trọng nhất củ",
  "e": "Hàm băm có tối thiểu 2 thuộc tính cơ bản: nén (đầu vào dài bất kỳ, đầu ra dài cố định n bit) và dễ tính toán (biết h và x thì tính h(x) dễ dàng). Đầu ra cố định chỉ là một phần của thuộc tính nén, không tách thành thuộc tính riêng. Tính một chiều là yêu cầu bổ sung của lớp hàm băm một chiều (OWHF), không phải hàm băm nào cũng có, ví dụ CRC."
 },
 "344": {
  "p": "Một trong các ứng dụng phổ biến của các ",
  "e": "Các hàm băm như MD5, SHA1 được dùng để mã hóa mật khẩu: hệ thống chỉ lưu giá trị băm, khi đăng nhập thì băm mật khẩu nhập vào rồi so sánh, không cần khôi phục mật khẩu gốc. Vì băm là một chiều nên không hợp với dữ liệu cần đọc lại như số thẻ tín dụng, địa chỉ hay tên tài khoản. Nói chặt chẽ, đây là băm mật khẩu chứ không phải mã hóa có thể giải mã."
 },
 "345": {
  "p": "Các giải thuật mã hóa khóa đối xứng thôn",
  "e": "DES, 3-DES và AES đều là giải thuật mã hóa khóa đối xứng, dùng chung một khóa bí mật cho cả mã hóa và giải mã. Hai nhóm có RSA bị loại vì RSA là mã hóa khóa công khai (bất đối xứng). Nhóm có PGP cũng sai vì PGP là một chuẩn/giao thức bảo mật kết hợp nhiều kỹ thuật, không phải một giải thuật mã hóa đối xứng."
 },
 "346": {
  "p": "Giao thức SSL sử dụng giao thức SSL Hand",
  "e": "Trong SSL Handshake, các bên xác thực thông tin nhận dạng của nhau bằng chứng chỉ số; ít nhất một thực thể, thường là máy chủ, phải có chứng chỉ do CA tin cậy cấp. Mã hóa khóa công khai trong pha này chủ yếu dùng để trao đổi khóa phiên, còn mã hóa khóa bí mật dùng để mã hóa dữ liệu. Chữ ký số chỉ xác nhận được danh tính khi khóa công khai đã được chứng chỉ gắn với chủ thể."
 },
 "347": {
  "p": "Mã hoá thông tin có thể được sử dụng để ",
  "e": "Mã hóa thông tin có thể đảm bảo bốn thuộc tính trên đường truyền: bí mật, toàn vẹn, xác thực và không thể chối bỏ. Các nhóm có tính sẵn sàng đều sai, vì mã hóa không ngăn được sự cố hay tấn công từ chối dịch vụ làm gián đoạn hệ thống. Tính hữu dụng cũng không nằm trong các thuộc tính mà mã hóa đảm bảo."
 },
 "348": {
  "p": "Chứng chỉ số khóa công khai là một tài l",
  "e": "Chứng chỉ số khóa công khai là tài liệu điện tử sử dụng một chữ ký số, thường là của CA, để liên kết khóa công khai với thông tin nhận dạng của chủ thể. Chỉ có chuỗi băm thì không đủ, vì ai cũng tính lại được và không cho biết ai bảo chứng. Giải thuật chỉ là phương pháp tạo ra chữ ký, còn chữ ký mật mã không phải thuật ngữ dùng trong định nghĩa này."
 },
 "349": {
  "p": "Giao thức bảo mật SSL đảm bảo tính bí mậ",
  "e": "SSL dùng khóa phiên với mã hóa khóa bí mật để giữ bí mật dữ liệu, và dùng hàm băm có khóa MAC để đảm bảo tính toàn vẹn và xác thực thông điệp. MDC không có khóa nên kẻ tấn công sửa dữ liệu rồi tính lại được giá trị băm. Mã hóa khóa công khai chỉ dùng để trao đổi khóa phiên, còn chữ ký số quá chậm để áp dụng cho từng thông điệp."
 },
 "350": {
  "p": "Hệ mật DES sử dụng khối khoá được tạo bở",
  "e": "Khóa DES dài 64 bit, trong đó 56 bit thực sự được sử dụng và 8 bit dùng để kiểm tra chẵn lẻ (parity). Nói 64 bit ngẫu nhiên là sai vì 8 bit chẵn lẻ được tính từ các bit còn lại. Nói 56 bit ngẫu nhiên thì mới chỉ nêu phần hiệu dụng, chưa mô tả đủ khối khóa, còn 128 bit không phải kích thước khóa của DES."
 },
 "351": {
  "p": "Đâu là ưu điểm của quản lý khóa tập trun",
  "e": "Với n thực thể, mỗi thực thể chỉ chia sẻ một khóa dài hạn với trung tâm, nên cả hệ thống chỉ có n khóa dài hạn thay vì n(n-1)/2 khóa nếu từng cặp tự chia sẻ. Mỗi bên phải giữ n khóa là sai, còn nguy cơ nút cổ chai là nhược điểm. Theo ngân hàng đề, ý được chọn là tổng số khóa; lưu ý rằng mỗi bên chỉ cần duy trì 1 khóa dài hạn cũng là một ưu điểm đúng."
 },
 "352": {
  "p": "Điểm khác nhau chính giữa hai loại hàm b",
  "e": "MDC (mã phát hiện sửa đổi) là hàm băm không khóa, đầu vào chỉ có thông điệp; MAC (mã xác thực thông điệp) là hàm băm có khóa, đầu vào gồm thông điệp và một khóa. Nhờ có khóa, MAC tự đảm bảo được toàn vẹn thông điệp, còn MDC phải kết hợp biện pháp khác như chữ ký số. Việc loại nào an toàn hơn hay chống đụng độ tốt hơn tùy giải thuật cụ thể, không phải tiêu chí phân loại."
 },
 "353": {
  "p": "Hạ tầng khóa công khai (PKI) là một tập ",
  "e": "PKI là tập các phần cứng, phần mềm, nhân lực, chính sách và thủ tục để tạo, quản lý, phân phối, sử dụng, lưu trữ và thu hồi các chứng chỉ số. Từ khóa quan trọng là thu hồi: chứng chỉ bị lộ khóa hoặc không còn hợp lệ phải được CA thu hồi để các bên ngừng tin cậy, chứ không chỉ loại bỏ. Định nghĩa cũng dùng từ lưu trữ, không phải sao lưu."
 },
 "354": {
  "p": "Thuật giải MD5 dùng để:",
  "e": "MD5 tạo giá trị băm 128 bit đại diện cho dữ liệu; so sánh giá trị băm trước và sau sẽ phát hiện dữ liệu bị thay đổi, nên MD5 dùng để kiểm tra tính toàn vẹn (checksum). MD5 không giấu nội dung nên không bảo mật thông điệp, và cũng không phân phối khóa. Vì là hàm băm không khóa, tự nó không xác thực được ai tạo ra thông điệp. Lưu ý MD5 đã bị tìm ra đụng độ nên không còn an toàn."
 },
 "355": {
  "p": "PGP đảm bảo tính bí mật thông điệp bằng ",
  "e": "PGP sinh một khóa phiên ngẫu nhiên và dùng mã hóa khóa đối xứng với khóa này để mã hóa thông điệp, vì mã hóa đối xứng nhanh. Khóa công khai của người nhận chỉ dùng để mã hóa khóa phiên gửi kèm, không mã hóa trực tiếp cả thông điệp. Hai cách ghép đối xứng với khóa công khai và bất đối xứng với khóa phiên đều sai loại khóa."
 },
 "356": {
  "p": "Số lượng các khóa phụ (subkey) cần được ",
  "e": "DES có 16 vòng lặp chính, mỗi vòng dùng một khóa phụ 48 bit khác nhau, nên cần tạo 16 khóa phụ từ khóa chính. Khi giải mã, DES vẫn dùng 16 khóa phụ này nhưng theo thứ tự ngược lại. Con số 12 và 14 là số vòng lặp của AES với khóa 192 bit và 256 bit, còn 18 không liên quan đến DES."
 },
 "357": {
  "p": "Nếu muốn xem một tài liệu “bảo mật” được",
  "e": "Trong hệ mật bất đối xứng, bên gửi mã hóa tài liệu bằng khóa công khai của bạn, nên chỉ khóa cá nhân (khóa riêng) của bạn mới giải mã được. Khóa công khai của bạn ai cũng biết và chỉ dùng để mã hóa. Khóa cá nhân của bên gửi thì chỉ họ được giữ, còn khóa công khai của bên gửi dùng để kiểm tra chữ ký số của họ."
 },
 "358": {
  "p": "Các loại khoá mật mã nào sau đây dễ bị c",
  "e": "Khóa càng ngắn thì không gian khóa càng nhỏ và càng dễ bị vét cạn. Khóa 40 bit chỉ có 2^40 khả năng, ít hơn khóa 56 bit tới 2^16 = 65536 lần, nên dễ bị phá nhất trong các lựa chọn. Khóa 56 bit của DES hiện cũng không còn an toàn, trong khi khóa 128 bit và 256 bit vẫn ngoài khả năng vét cạn của máy tính hiện nay."
 },
 "359": {
  "p": "Các phát biểu sau đây phát biểu nào đúng",
  "e": "Các mã khối thông dụng như DES, 3-DES, AES, IDEA, Blowfish đều dùng chung một khóa cho mã hóa và giải mã, nên nói hầu hết mã hóa khối là đối xứng là đúng. Thời gian vét cạn tăng theo hàm mũ của độ dài khóa, không tỷ lệ với kích thước khóa, nên cũng không thể chọn tất cả đều đúng. Lưu ý: nhận định về Feistel gây tranh cãi, vì DES, Blowfish, Twofish dùng cấu trúc này nhưng AES, IDEA, RC4 thì không."
 },
 "360": {
  "p": "Ở hệ mật mã nào người gửi và người nhận ",
  "e": "Hệ mật mã không đối xứng (khóa công khai) dùng một cặp khóa: người gửi mã hóa bằng khóa công khai của người nhận, người nhận giải mã bằng khóa riêng của mình. Hệ đối xứng thì hai bên dùng chung một khóa bí mật. Blowfish và Skipjack đều là giải thuật mã hóa khối đối xứng cụ thể nên cũng dùng chung một khóa."
 },
 "361": {
  "p": "Mã hóa nào sau đây là một tiêu chuẩn dùn",
  "e": "Theo ngân hàng đề, câu này hỏi chuẩn dùng để tạo bản tóm lược thông điệp (message digest) an toàn, tức SHA - Secure Hash Algorithm. Digital Signature Standard là chuẩn chữ ký số, Data Encryption Standard (DES) là chuẩn mã hóa dữ liệu, còn chữ kí dữ liệu tiêu chuẩn không phải tên một chuẩn. Lưu ý: đề viết mã hóa và thông điệp an toàn khá mơ hồ, vì SHA là hàm băm chứ không phải giải thuật mã hóa."
 },
 "362": {
  "p": "Nội dung nào sau đây không cần sử dụng m",
  "e": "Mật mã trực tiếp đảm bảo các thuộc tính bí mật, toàn vẹn, xác thực và không thể chối bỏ, nên bảo mật, toàn vẹn và xác thực đều cần đến nó. Truy cập không nằm trong nhóm này: việc cho phép hay từ chối truy nhập chủ yếu do cơ chế điều khiển truy nhập và phân quyền thực hiện. Lưu ý mật mã vẫn có thể hỗ trợ điều khiển truy nhập, chỉ là không bắt buộc."
 },
 "363": {
  "p": "Trong DES mỗi hàm chọn Si được dùng để :",
  "e": "Mỗi hàm chọn Si (hộp S) của DES nhận 6 bit và tra bảng để cho ra 4 bit theo phép thay thế phi tuyến. Biến đổi 48 bit thành 32 bit là kết quả của cả 8 hộp S1–S8 cộng lại (8 x 6 = 48, 8 x 4 = 32), không phải của từng hộp. Đầu vào 32 bit hay 16 bit không khớp với cách chia khối 48 bit thành 8 phần."
 },
 "364": {
  "p": "Thuật giải SHA là :",
  "e": "SHA là họ hàm băm một chiều: tính giá trị băm thì dễ nhưng khôi phục thông điệp gốc rất khó. SHA được dùng để tạo chuỗi đại diện trong quá trình tạo chữ ký số, và SHA-1 cho giá trị băm 160 bit, nên cả ba nhận định đều được coi là đúng. Lưu ý con số 160 bit chỉ đúng với SHA-0 và SHA-1; SHA-2 cho đầu ra 224, 256, 384 hoặc 512 bit."
 },
 "365": {
  "p": "Văn bản sau khi được mã hóa gọi là gì?",
  "e": "Bản rõ (plaintext) sau khi mã hóa trở thành bản mã, hay văn bản mã (ciphertext), tức thông tin ở dạng đã bị xáo trộn. Khóa công khai là khóa dùng để mã hóa trong hệ bất đối xứng, không phải kết quả của việc mã hóa. Chứng chỉ gắn khóa công khai với chủ thể, còn mật mã đối xứng là tên một loại hệ mã hóa."
 },
 "366": {
  "p": "Các thuật toán nào sau đây không phải là",
  "e": "Elliptic Curve là mật mã khóa công khai (bất đối xứng), nên nhóm IDEA, Blowfish, AES, Elliptic Curve là nhóm duy nhất không gồm toàn thuật toán mã hóa đối xứng. Các thuật toán còn lại xuất hiện trong đề, gồm Triple-DES, RC4, RC5, IDEA, Blowfish và AES, đều dùng chung một khóa bí mật cho mã hóa và giải mã nên thuộc loại đối xứng."
 },
 "367": {
  "p": "Sử dụng bao nhiêu bit với DES để có hiệu",
  "e": "DES chỉ thực sự sử dụng 56 bit khóa để mã hóa, đó là kích thước khóa hiệu dụng. Con số 64 dễ gây nhầm vì khóa DES có độ dài danh nghĩa 64 bit, nhưng 8 bit trong đó dùng để kiểm tra chẵn lẻ. Còn 32 là số bit của mỗi nửa khối dữ liệu và 16 là số vòng lặp của DES, đều không phải kích thước khóa."
 },
 "368": {
  "p": "Thuật giải SHA-1 dùng để :",
  "e": "SHA-1 là hàm băm nhận thông điệp có độ dài bất kỳ và tạo giá trị băm cố định 160 bit, thường biểu diễn bằng 40 số hexa. Độ dài 256 bit là của SHA-256 thuộc họ SHA-2. SHA-1 không sinh khóa đối xứng, và chỉ cung cấp chuỗi đại diện cho quá trình ký; bản thân chữ ký số được tạo bằng khóa riêng và một giải thuật chữ ký như RSA hoặc DSA."
 },
 "369": {
  "p": "Ưu điểm của mật khẩu một lần (OTP-One Ti",
  "e": "Mật khẩu một lần chỉ dùng cho một phiên làm việc hoặc một giao dịch, nên kẻ tấn công có nghe lén được cũng không dùng lại được. Vì vậy slide nêu ưu điểm của OTP là tránh được tấn công kiểu replay (phát lại). Vét cạn, từ điển hay phá mã là các cách đoán hoặc khôi phục mật khẩu; chúng được hạn chế chủ yếu nhờ mật khẩu khó đoán và thuật toán mạnh, không phải ưu điểm đặc trưng của OTP."
 },
 "370": {
  "p": "Phát biểu nào sau đây đúng với cơ chế đi",
  "e": "MAC hạn chế truy cập dựa trên tính nhạy cảm của thông tin (thường được gán nhãn) và sự trao quyền chính thức; quyền do người quản trị định trước theo chính sách an toàn của tổ chức. Cho người tạo đối tượng cấp quyền cho người khác là đặc điểm của DAC. MAC chủ yếu dùng trong an ninh, quân đội, ngân hàng nên không phải phổ biến nhất. Lưu ý: MAC thường được coi là chặt chẽ, nhưng đó chỉ là nhận xét so sánh."
 },
 "371": {
  "p": "Ba cơ chế điều khiển truy nhập thông dụn",
  "e": "Các biện pháp kiểm soát truy cập thông dụng gồm DAC (tùy chọn), MAC (bắt buộc) và RBAC (dựa trên vai trò); slide còn kể thêm loại dựa trên luật (Rule-Based). Các bộ ba còn lại đều chứa BAC hoặc RRAC, không phải tên của cơ chế điều khiển truy nhập nào trong bài học."
 },
 "372": {
  "p": "Ma trận điều khiển truy nhập là một phươ",
  "e": "Ma trận điều khiển truy nhập (ACM) mô tả quyền bằng ma trận 2 chiều: một chiều là chủ thể (người dùng, tiến trình), một chiều là đối tượng cần bảo vệ (file, tiến trình), mỗi ô ghi các quyền như đọc, ghi, thực thi, sở hữu. Vai trò là khái niệm của RBAC, luật thuộc điều khiển truy nhập dựa trên luật, còn chính sách không phải là một chiều của ma trận này."
 },
 "373": {
  "p": "Đâu là tên viết đúng của Hệ thống phát h",
  "e": "IDS là viết tắt của Intrusion Detection System: intrusion là sự xâm nhập, detection là danh từ chỉ việc phát hiện. Instruction nghĩa là chỉ dẫn hoặc lệnh, không liên quan đến xâm nhập. Detecting và Detector tuy gần nghĩa nhưng không phải tên thuật ngữ chuẩn. Tương tự, IPS là Intrusion Prevention System, hệ thống ngăn chặn xâm nhập."
 },
 "374": {
  "p": "Ưu điểm của điều khiển truy nhập dựa trê",
  "e": "Slide nêu hai ưu điểm của sinh trắc học: có khả năng bảo mật cao và luôn đi cùng chủ thể, vì vân tay, tròng mắt hay khuôn mặt gắn liền với cơ thể, không thể để quên như thẻ hay mật khẩu. Chi phí thấp là sai vì chi phí đắt chính là một nhược điểm. Độ ổn định cũng không phải ưu điểm, do tỷ lệ nhận dạng sai tương đối lớn khi có nhiễu; hỗ trợ rộng rãi không được nêu là ưu điểm."
 },
 "375": {
  "p": "Phát biểu nào sau đây đúng với cơ chế đi",
  "e": "RBAC cho phép người dùng truy nhập thông tin và hệ thống dựa trên vai trò (role) của họ trong công ty, tổ chức; quyền được gom theo nhóm vai trò như Quản lý, Giáo viên, Sinh viên. Cấp quyền theo tính nhạy cảm của thông tin là đặc điểm của MAC, còn cho người tạo đối tượng cấp quyền cho người khác là của DAC. Mức độ sử dụng rộng rãi không phải đặc trưng định nghĩa RBAC."
 },
 "376": {
  "p": "Mô hình kiểm soát truy cập Bell-LaPadula",
  "e": "Bell-LaPadula là mô hình bảo mật đa cấp: tài liệu và người dùng đều được gán mức bảo mật, việc đọc và ghi bị ràng buộc bởi các mức đó, bản thân người dùng không tự thay đổi được. Đây chính là cách triển khai MAC. DAC để chủ sở hữu tự cấp quyền, RBAC dựa trên vai trò, còn Rule-based AC dựa trên tập luật định nghĩa trước như ở tường lửa."
 },
 "377": {
  "p": "Một trong các dạng khóa mã được sử dụng ",
  "e": "Theo slide, ứng dụng rộng rãi nhất của khóa mã trong điều khiển truy nhập là chứng chỉ số, trong đó thông tin nhận dạng và khóa công khai của chủ thể được một CA có thẩm quyền ký. Thẻ ATM thuộc nhóm thẻ, còn e-token và mobile-token thuộc nhóm thẻ bài (token); đó là phương tiện mang hoặc sinh thông tin xác thực, không phải một dạng khóa mã."
 },
 "378": {
  "p": "Tường lửa không trạng thái dễ bị tấn côn",
  "e": "Tường lửa không trạng thái lọc từng gói tin riêng rẽ, không quan tâm gói thuộc kết nối nào. Do không nhớ các gói đi trước của cùng kết nối, nó không nhận ra một gói giả mạo địa chỉ hay nội dung là bất thường. Không chống được hiểm họa bên trong, tấn công hướng dữ liệu và file nhiễm vi rút là hạn chế chung của tường lửa, không phải nguyên nhân của điểm yếu này."
 },
 "379": {
  "p": "Một ưu điểm của tường lửa có trạng thái ",
  "e": "Tường lửa có trạng thái lưu trạng thái các kết nối mạng đi qua nó, nhờ đó phân biệt được gói tin thuộc các kết nối khác nhau và chỉ cho qua gói thuộc kết nối đang hoạt động. Việc theo dõi trạng thái tốn thêm tài nguyên nên không phải là lợi thế về tốc độ. Nhận dạng phần mềm độc hại hay lọc nội dung gói không phải là khả năng mà việc lưu trạng thái mang lại."
 },
 "380": {
  "p": "Mục đích chính của điều khiển truy nhập ",
  "e": "Mục đích chính của điều khiển truy nhập là đảm bảo tính bí mật (chỉ người có thẩm quyền truy nhập được), tính toàn vẹn (không bị sửa đổi trái phép) và tính sẵn dùng (đáp ứng kịp thời cho người dùng thực sự). Tính xác thực không nằm trong bộ ba này. Bộ có cụm tính bảo mật dễ gây nhầm: thuật ngữ đúng cho confidentiality ở đây là tính bí mật, còn bảo mật là khái niệm rộng hơn."
 },
 "381": {
  "p": "Tìm phát biểu đúng về phát hiện xâm nhập",
  "e": "Phát hiện dựa trên chữ ký so khớp với cơ sở dữ liệu mẫu tấn công đã biết nên phát hiện các tấn công này hiệu quả, còn phương pháp dựa trên bất thường có tỷ lệ cảnh báo sai tương đối cao hơn. Về tấn công mới thì ngược lại: dựa trên chữ ký không phát hiện được do chưa có mẫu, dựa trên bất thường lại có tiềm năng phát hiện. Lưu ý ưu thế của chữ ký chỉ đúng với tấn công đã biết."
 },
 "382": {
  "p": "Một trong các nhược điểm chính của điều ",
  "e": "Slide liệt kê các nhược điểm của sinh trắc học gồm: chi phí đắt, chậm do đòi hỏi khối lượng tính toán lớn và tỷ lệ nhận dạng sai tương đối lớn do nhiễu. Trong các ý đưa ra chỉ có chi phí đắt thuộc danh sách này. Khó sử dụng là không đúng vì người dùng chỉ cần chạm tay hoặc nhìn vào thiết bị; công nghệ phức tạp hay ít được hỗ trợ không được nêu là nhược điểm chính."
 },
 "383": {
  "p": "Tìm phát biểu đúng về dịch vụ xác thực t",
  "e": "Xác thực (authentication) là quá trình xác minh tính chân thực của các thông tin nhận dạng mà người dùng cung cấp, ví dụ kiểm tra mật khẩu có khớp với tên truy cập đã khai báo hay không. Điểm mấu chốt là kiểm tra thông tin do người dùng đưa ra có thật không. Các phát biểu còn lại chỉ nói chung về xác minh nhận dạng của người dùng hoặc chủ thể, thiếu ý về tính chân thực nên không khớp định nghĩa."
 },
 "384": {
  "p": "Nguyên tắc bảo mật tài nguyên của mô hìn",
  "e": "Bell-LaPadula bảo vệ tính bí mật nên ngăn thông tin chảy từ mức cao xuống mức thấp. Đọc xuống: người dùng chỉ đọc được đối tượng cùng mức hoặc thấp hơn. Ghi lên: chỉ ghi được vào đối tượng cùng mức hoặc cao hơn. Nếu cho đọc lên, người mức thấp xem được tài liệu mật hơn; nếu cho ghi xuống, người mức cao có thể làm lộ bí mật cho mức thấp."
 },
 "385": {
  "p": "Sự khác biệt chính giữa IDS và IPS là",
  "e": "IDS và IPS về cơ bản giống nhau ở chức năng giám sát. Khác biệt là IPS thường đặt giữa đường truyền thông nên có thể chủ động ngăn chặn tấn công bị phát hiện, còn IDS chủ yếu giám sát và cảnh báo, không có khả năng chủ động ngăn chặn. Vì chức năng phát hiện tương tự nhau, không thể nói hệ thống nào phát hiện hiệu quả hơn."
 },
 "386": {
  "p": "Một hệ thống điều khiển truy nhập có thể",
  "e": "Ba dịch vụ cấu thành hệ thống điều khiển truy nhập là xác thực (Authentication), trao quyền (Authorization) và quản trị (Administration), trong đó quản trị cho phép thêm, bớt, sửa tài khoản và quyền truy nhập. Accountability (trách nhiệm giải trình) dễ gây nhầm với mô hình AAA, nhưng chữ A thứ ba của AAA là Accounting, và bài học nêu dịch vụ thứ ba là quản trị. Availability là một thuộc tính an toàn, còn Authenticator, Authorizator, Administrator không phải tên dịch vụ."
 },
 "387": {
  "p": "Đâu là một loại tường lửa?",
  "e": "Slide chia tường lửa thành ba loại: lọc gói tin (packet-filtering), cổng ứng dụng (application-level gateway) và cổng chuyển mạch (circuit-level gateway). Cổng ứng dụng còn gọi là proxy server, chuyển tiếp lưu lượng ở mức ứng dụng; WAF là dạng được dùng rộng rãi. Application server là máy chủ chạy ứng dụng, còn server gateway và gateway server không phải tên loại tường lửa."
 },
 "388": {
  "p": "Tại sao một hệ thống phát hiện xâm nhập ",
  "e": "Phương pháp dựa trên chữ ký chỉ nhận ra những gì khớp với cơ sở dữ liệu chữ ký, mà chữ ký của tấn công mới chưa có trong đó nên hệ thống bỏ sót. Nói tấn công mới không có chữ ký là chưa chính xác: sau khi được phân tích, chúng vẫn có thể được tạo chữ ký và cập nhật. Mức thiệt hại hay việc có gây bất thường không liên quan đến cơ chế so khớp này."
 },
 "389": {
  "p": "Hai dịch vụ quan trọng nhất của một hệ t",
  "e": "Trong ba dịch vụ xác thực, trao quyền và quản trị, slide chỉ rõ hai dịch vụ thiết yếu là xác thực (Authentication) và trao quyền (Authorization): trước hết xác minh người dùng là ai, sau đó xác định họ được truy nhập tài nguyên nào. Quản trị chỉ hỗ trợ quản lý tài khoản và quyền. Administrator hay Authenticator chỉ người hoặc thành phần thực hiện, không phải tên dịch vụ."
 },
 "390": {
  "p": "Danh sách điều khiển truy nhập ACL thực ",
  "e": "ACL gắn với từng đối tượng: mỗi đối tượng có một danh sách gồm các bản ghi dạng (chủ thể, thao tác), ví dụ bản ghi (Alice, write) của một file nghĩa là Alice được ghi file đó. Gán cho mỗi người dùng một danh sách đối tượng là cách tiếp cận ngược lại (danh sách năng lực). Quản lý quyền bằng ma trận là kỹ thuật ma trận điều khiển truy nhập ACM."
 },
 "391": {
  "p": "Số lượng nhân tố (factor) xác thực sử dụ",
  "e": "Thẻ thông minh sử dụng hai nhân tố để xác thực: cái bạn có (what you have) là chiếc thẻ, và cái bạn biết (what you know) là số PIN. Kẻ trộm lấy được thẻ mà không biết PIN thì vẫn không truy nhập được. Muốn có ba nhân tố phải bổ sung thêm đặc điểm sinh trắc, còn một nhân tố là trường hợp chỉ dùng mật khẩu."
 },
 "392": {
  "p": "Điều khiển truy nhập là quá trình mà tro",
  "e": "Theo định nghĩa trong bài học, điều khiển truy nhập là quá trình trong đó người dùng được nhận dạng và trao quyền truy nhập đến các thông tin, hệ thống và tài nguyên. Các cặp từ còn lại như xác thực và cho phép, kiểm chứng và cấp phép, chứng minh danh tính và trao quyền tuy gần nghĩa nhưng không đúng cặp thuật ngữ của định nghĩa mà câu hỏi yêu cầu điền."
 },
 "393": {
  "p": "Tường lửa không thể chống lại...",
  "e": "Slide nêu tường lửa không thể chống lại các tấn công hướng dữ liệu hoặc tấn công vào lỗ hổng an ninh của phần mềm, vì chúng nằm trong nội dung của luồng dữ liệu vốn được phép đi qua. Ngược lại, tường lửa được dùng để bảo vệ mạng cục bộ trước đe dọa từ bên ngoài, trong đó có Internet, và có thể ngăn giả mạo địa chỉ IP (IP spoofing)."
 },
 "394": {
  "p": "Kiểm soát truy cập dựa trên luật (Rule-b",
  "e": "Tường lửa (firewall) và proxy là ví dụ điển hình của điều khiển truy nhập dựa trên luật: chúng dùng một tập luật định nghĩa trước, dựa trên địa chỉ IP nguồn và đích, tên miền, phần mở rộng file hoặc từ khóa để cho phép hay chặn. VPN tạo đường truyền riêng an toàn, SSL/TLS bảo vệ dữ liệu trên đường truyền, còn Kerberos là dịch vụ xác thực."
 },
 "395": {
  "p": "Các hệ thống phát hiện xâm nhập có thể t",
  "e": "Phân loại theo nguồn dữ liệu, có hai nhóm hệ thống: NIDS phân tích lưu lượng mạng, HIDS phân tích các sự kiện xảy ra trên host. Vì vậy dữ liệu đầu vào có thể đến từ cả mạng và các host. Chỉ nêu mạng hoặc chỉ nêu host thì đúng nhưng chưa đủ, còn router chỉ là một thiết bị trong mạng mà IDS có thể kết nối vào."
 },
 "396": {
  "p": "Một nhiệm vụ chính của các hệ thống IDS/",
  "e": "Nhiệm vụ chính của IDS/IPS là giám sát lưu lượng mạng hoặc các hành vi trên một hệ thống để nhận dạng dấu hiệu tấn công, xâm nhập; sau đó ghi log, cảnh báo hoặc ngăn chặn. Hai mô tả chỉ nói đến lưu lượng mạng hoặc chỉ nói đến hành vi trên hệ thống là chưa đầy đủ, vì mỗi mô tả chỉ ứng với NIDS hoặc HIDS. Tấn công ngược lại tin tặc không phải nhiệm vụ của IDS/IPS."
 },
 "397": {
  "p": "Ví điện tử Paypal là một dạng...",
  "e": "Trong bài học, ví điện tử của PayPal được đưa ra làm ví dụ về thẻ bài (token) dùng trong thanh toán trực tuyến, cùng nhóm với token của RSA Security. Thẻ thông minh là thẻ nhựa gắn chip điện tử, thẻ ATM là thẻ vật lý của ngân hàng, còn khóa mã có ứng dụng tiêu biểu là chứng chỉ số, nên đều không phải cách phân loại của PayPal ở đây."
 },
 "398": {
  "p": "Phát biểu nào sau đây đúng với cơ chế đi",
  "e": "DAC cho phép người dùng cấp hoặc hủy quyền truy nhập cho người khác đến các đối tượng thuộc quyền điều khiển của mình; chủ sở hữu có toàn quyền với đối tượng họ tạo ra. Cấp quyền theo tính nhạy cảm của thông tin là đặc điểm của MAC, và MAC mới thường được coi là chặt chẽ. Lưu ý: DAC đúng là rất phổ biến trong các hệ điều hành, nhưng đó không phải đặc trưng định nghĩa cơ chế này."
 },
 "399": {
  "p": "Phương pháp xác thực nào dưới đây có thể",
  "e": "Theo ngân hàng đề, vân tay được chọn vì là đặc điểm sinh trắc, có khả năng bảo mật cao và luôn đi cùng chủ thể, trong khi mật khẩu có thể bị đoán, thẻ và khóa của chứng chỉ số có thể bị mất hoặc đánh cắp. Lưu ý: slide chỉ nói sinh trắc có khả năng bảo mật cao, đồng thời nêu tỷ lệ nhận dạng sai tương đối lớn; thực tế thẻ thông minh kèm PIN dùng hai nhân tố cũng rất an toàn."
 },
 "400": {
  "p": "Đâu là phát biểu đúng về NIDS (Network-b",
  "e": "NIDS và HIDS khác nhau ở nguồn dữ liệu: NIDS phân tích lưu lượng mạng để phát hiện tấn công cho cả mạng hoặc một phần mạng, HIDS phân tích các sự kiện trong hệ thống hoặc dịch vụ để bảo vệ chính hệ thống đó. Các nội dung còn lại lạc đề: vân tay thuộc sinh trắc học, phân biệt gói theo kết nối là của tường lửa có trạng thái, xác minh thông tin nhận dạng là dịch vụ xác thực."
 },
 "401": {
  "p": "Dạng xác thực sử dụng các thông tin nào ",
  "e": "Thẻ ATM kèm số PIN kết hợp hai nhân tố khác loại: cái bạn có (thẻ) và cái bạn biết (PIN), nên kẻ tấn công phải chiếm được cả hai. Tên truy nhập với mật khẩu hoặc với PIN đều chỉ thuộc nhóm cái bạn biết. Thẻ ATM với tên truy nhập cũng yếu vì tên truy nhập không phải thông tin bí mật, ai nhặt được thẻ cũng dễ dàng biết hoặc đoán ra."
 },
 "402": {
  "p": "Phát biểu nào sau đây đúng với tường lửa",
  "e": "Slide nêu rõ hạn chế của tường lửa: không chống được tấn công hướng dữ liệu, tấn công vào lỗ hổng phần mềm, tấn công không đi qua nó, và không ngăn được file nhiễm virus. Do đó các khẳng định ngăn được mọi virus hay mọi loại tấn công là sai. Lưu ý: theo phần kiểm soát hành vi, tường lửa có thể lọc bỏ thư rác ở mức nhất định, nhưng không bảo đảm chặn được các loại thư rác nói chung."
 },
 "403": {
  "p": "Phát hiện tấn công, xâm nhập dựa trên bấ",
  "e": "Phương pháp dựa trên bất thường xây dựng hồ sơ hành vi bình thường rồi cảnh báo khi hành vi hiện tại khác biệt rõ rệt, nên có thể phát hiện tấn công mới mà không cần biết trước thông tin về chúng. Việc không cần cơ sở dữ liệu chữ ký chỉ là hệ quả, chưa nêu đúng nguyên nhân. Tấn công mới thì chưa có sẵn chữ ký và cũng không hề dễ nhận biết."
 },
 "404": {
  "p": "Tính bảo mật của kỹ thuật điều khiển tru",
  "e": "Slide nêu tính bảo mật của mật khẩu dựa trên hai yếu tố: độ khó đoán (dùng nhiều loại ký tự, đủ dài) và tuổi thọ (không hết hạn, có thời hạn sống, dùng một lần). Kích thước và số loại ký tự chỉ là các thành phần của độ khó đoán nên nếu đứng riêng thì chưa đủ. Tần suất sử dụng không phải yếu tố được nêu."
 },
 "405": {
  "p": "Một trong các điểm yếu làm giảm hiệu quả",
  "e": "Câu này hỏi về điểm yếu của phương pháp phát hiện tấn công, xâm nhập dựa trên bất thường: tỷ lệ cảnh báo sai tương đối cao so với phương pháp dựa trên chữ ký, vì hành vi lạ nhưng hợp lệ cũng bị báo động. Không phát hiện được tấn công mới là nhược điểm của phương pháp dựa trên chữ ký. Tấn công DoS thường gây lưu lượng bất thường nên vẫn phát hiện được, còn khả năng ngăn chặn tùy thuộc hệ thống là IDS hay IPS."
 },
 "406": {
  "p": "Kiểm soát truy nhập DAC được định nghĩa ",
  "e": "DAC được định nghĩa là cơ chế hạn chế truy nhập đến các đối tượng dựa trên thông tin nhận dạng của chủ thể hoặc nhóm chủ thể, như bạn là ai, bạn biết gì, bạn có gì. Tính nhạy cảm của thông tin là căn cứ của MAC. Cụm thông tin người dùng quá chung chung, không phải thuật ngữ trong định nghĩa, còn thông tin check-in không liên quan."
 },
 "407": {
  "p": "Ưu điểm của thẻ bài (token) so với thẻ t",
  "e": "Thẻ bài thường có cơ chế xác thực mạnh hơn thẻ thông minh nhờ năng lực tính toán cao hơn: CPU xử lý mạnh hơn và bộ nhớ lưu trữ lớn hơn; mật khẩu dùng kèm thường là loại dùng một lần. Bài học không nêu ưu thế về giá hay mức độ phổ biến của thẻ bài. Cả hai đều thường dùng xác thực hai yếu tố nên đa dạng hơn cũng không phải điểm khác biệt."
 },
 "408": {
  "p": "Các phương pháp xử lý, phân tích dữ liệu",
  "e": "Slide liệt kê các phương pháp xử lý, phân tích dữ liệu và mô hình hóa cho phát hiện dựa trên bất thường gồm: thống kê, học máy (như HMM, máy trạng thái), khai phá dữ liệu và mạng nơ ron. Bộ thống kê, học máy, khai phá dữ liệu nằm trọn trong danh sách này. Các bộ khác bị lẫn agents, đồ thị hoặc đối sánh chuỗi, những phương pháp không có trong danh sách."
 },
 "409": {
  "p": "Loại tấn công nào sau đây chiếm quyền tr",
  "e": "Trong DAC, chương trình chạy với quyền của người dùng kích hoạt nó. Trojan horse giả danh chương trình có ích để lừa người khác chạy, rồi dùng chính quyền của họ mở file cho kẻ tấn công, việc mà tác giả trojan không làm trực tiếp được. Phishing lừa lấy thông tin cá nhân, spoofing giả mạo địa chỉ, man in the middle xen vào giữa đường truyền; chúng không khai thác cơ chế cấp quyền của DAC."
 },
 "410": {
  "p": "Quản trị văn phòng của bạn đang được huấ",
  "e": "RBAC cấp quyền theo vai trò: gán người quản trị văn phòng vào vai trò sao lưu thì họ có vừa đủ quyền để làm việc được giao, và dễ dàng thu hồi khi thôi nhiệm vụ. DAC phụ thuộc vào chủ sở hữu từng đối tượng, MAC cứng nhắc theo nhãn nhạy cảm, còn mã thông báo bảo mật chỉ chứng minh danh tính. Lưu ý: đề ghi là phương pháp xác thực, nhưng RBAC đúng ra là cơ chế điều khiển truy cập."
 },
 "411": {
  "p": "Yếu tố nào cần được sử dụng kết hợp với ",
  "e": "Thẻ thông minh xác thực bằng hai yếu tố: thẻ là cái bạn có, số PIN là cái bạn biết. Nhờ PIN, người nhặt được thẻ vẫn không dùng được. Thẻ nhớ cũng là vật sở hữu nên không bổ sung yếu tố khác loại, mã hóa khóa không phải yếu tố xác thực người dùng. Quét võng mạc là yếu tố sinh trắc có thể dùng thêm nhưng không phải thành phần đi kèm thông thường của thẻ."
 },
 "412": {
  "p": "Phát hiện tấn công, xâm nhập dựa trên bấ",
  "e": "Phương pháp này dựa trên giả thiết các hành vi xâm nhập thường có quan hệ chặt chẽ với các hành vi bất thường. Vì thế hệ thống lập hồ sơ của đối tượng lúc làm việc bình thường, rồi cảnh báo khi hành vi hiện tại khác biệt rõ nét. Gây tổn hại nghiêm trọng hay ngắt quãng dịch vụ chỉ là hậu quả có thể có của tấn công, còn quan hệ với dịch vụ được cung cấp không phải là giả thiết của phương pháp."
 },
 "413": {
  "p": "Tổ chức chính cấp phát chứng chỉ được gọ",
  "e": "CA (Certificate Authority) là cơ quan cấp và kiểm tra chứng chỉ số, ký xác nhận thông tin nhận dạng và khóa công khai của chủ thể. RA (Registration Authority) chỉ kiểm tra thông tin nhận dạng của người dùng theo yêu cầu của CA, và LRA là RA ở phạm vi cục bộ. CRL không phải tổ chức mà là danh sách các chứng chỉ đã bị thu hồi."
 },
 "414": {
  "p": "Bộ lọc gói thực hiện chức năng nào ?",
  "e": "Tường lửa lọc gói áp dụng một tập luật cho mỗi gói tin đi và đến để quyết định chuyển tiếp hay loại bỏ, nhờ đó ngăn các gói trái phép từ mạng bên ngoài đi vào. Cho phép tất cả các gói vào hoặc tất cả các gói ra thì không còn là lọc nữa. Loại trừ xung đột trong mạng là việc của cơ chế truy nhập đường truyền và thiết bị chuyển mạch, không phải của bộ lọc gói."
 },
 "415": {
  "p": "Tường lửa không thể chống lại...",
  "e": "Tường lửa thường đặt ở cổng vào của mạng nội bộ và chỉ kiểm soát lưu lượng đi qua nó, nên không thể chống lại các hiểm họa từ bên trong mạng, như nhân viên lạm dụng quyền hay máy nội bộ tấn công lẫn nhau. Các hiểm họa từ bên ngoài, trong đó có Internet, chính là đối tượng nó được dùng để ngăn chặn; tường lửa cũng có thể chặn giả mạo địa chỉ IP."
 },
 "416": {
  "p": "Bộ lọc địa chỉ MAC được định nghĩa như :",
  "e": "Theo ngân hàng đề, lọc địa chỉ MAC là ngăn truy cập từ những địa chỉ MAC (địa chỉ vật lý của card mạng) nhất định; ở đây MAC không phải Mandatory Access Control. Cơ chế này không mã hóa địa chỉ và cũng không phải tường lửa cá nhân. Lưu ý: thực tế bộ lọc có thể cấu hình theo danh sách chặn hoặc danh sách cho phép, nhưng luôn xét địa chỉ của thiết bị truy cập đến, tức là truy cập từ một địa chỉ MAC."
 },
 "417": {
  "p": "Các hệ điều hành Microsoft Windows và Li",
  "e": "Theo ngân hàng đề, Windows và Linux dùng DAC vì chủ sở hữu file tự cấp quyền cho người khác, và dùng Role-BAC vì quyền có thể gán theo nhóm hoặc vai trò như nhóm quản trị. Rule-BAC là đặc trưng của tường lửa, proxy. Lưu ý: slide không nêu mô hình của từng hệ điều hành; thực tế cả hai có thêm cơ chế kiểu MAC như SELinux trên Linux, nên cặp DAC và MAC cũng có thể tranh luận."
 },
 "418": {
  "p": "Cho biết câu nào đúng trong các câu sau",
  "e": "Theo ngân hàng đề, chức năng chính của firewall là kiểm soát luồng thông tin giữa mạng cần bảo vệ và Internet theo chính sách truy nhập đã thiết lập, khớp với slide: chỉ gói tin hợp lệ theo chính sách an ninh mới được đi qua. Không thể nói mọi firewall đều quyết định dựa vào địa chỉ nguồn, nên phương án chọn tất cả bị loại. Lưu ý: ý về phần cứng lẫn phần mềm khá gần đúng, song slide viết là phần cứng hoặc phần mềm."
 },
 "419": {
  "p": "Những chữ đầu của nhóm từ ACL là tên viế",
  "e": "ACL là viết tắt của Access Control List, danh sách điều khiển truy cập: nó chỉ ra người dùng hoặc tiến trình nào được truy cập đối tượng nào và được thực hiện thao tác gì. Đây là một trong hai kỹ thuật phổ biến để cài đặt DAC, bên cạnh ma trận ACM. Các cụm Allowed Computer List, Access Control Library và Arbitrary Code Language không phải là nghĩa của ACL trong lĩnh vực này."
 },
 "420": {
  "p": "Để đánh giá điểm mạnh của hệ thống IDS n",
  "e": "Theo ngân hàng đề, điểm mạnh của IDS được đánh giá qua tất cả các yếu tố đã nêu: khởi sự, cách thực hiện, biểu hiện mà nó ghi nhận, giám sát vị trí và những đặc trưng ghép nối hoặc tích hợp. Mỗi nhóm riêng lẻ chỉ liệt kê một phần nên chưa đầy đủ. Lưu ý: slide môn học không trình bày bộ tiêu chí này, nên bạn chỉ cần nhớ theo ngân hàng đề."
 },
 "421": {
  "p": "Các phát biểu sau đây, phát biểu nào là ",
  "e": "Theo ngân hàng đề, mô tả đúng nhất là firewall giúp hệ thống phát hiện và ngăn chặn truy cập trái phép, vì nó chỉ cho các gói tin hợp lệ theo chính sách an ninh đi qua. Mô tả ngăn được tấn công từ bên trong là sai, do tường lửa không chống được hiểm họa từ mạng nội bộ. Lưu ý: gọi firewall là điểm chặn hay vành đai phòng thủ cũng hợp lý, chỉ kém đầy đủ về chức năng."
 },
 "422": {
  "p": "Sau khi một user được định danh và xác t",
  "e": "Sau khi được định danh và xác thực, người dùng phải được ủy quyền (authorization, còn gọi là trao quyền): bước này xác định những tài nguyên mà họ được phép truy cập. Xác thực thành công chỉ chứng minh họ là ai, chưa cho biết họ được làm gì. Mã hóa và truyền lại liên quan đến dữ liệu, còn enable chỉ là kích hoạt tài khoản, không quyết định quyền trên tài nguyên."
 },
 "423": {
  "p": "Các mức độ nhạy cảm của thông tin được c",
  "e": "Các mức nhạy cảm từ cao xuống thấp là: Top Secret (lộ ra gây thiệt hại trầm trọng cho an ninh quốc gia), Secret (gây một loạt thiệt hại), Confidential (gây thiệt hại), Unclassified (không gây thiệt hại). Các dãy khác đặt Secret trên Top Secret hoặc xếp từ thấp lên cao. Nên bám vào tên tiếng Anh, vì slide dịch Top Secret là Tối mật, khác thứ bậc quen dùng ở Việt Nam là Tuyệt mật cao hơn Tối mật."
 },
 "424": {
  "p": "Phương pháp quét võng mạc thích hợp nhất",
  "e": "Quét võng mạc là phương pháp sinh trắc học, dùng đặc điểm cơ thể để kiểm chứng một người đúng là người họ khai báo, nên phục vụ trực tiếp cho xác thực. Kiểm định là ghi lại và xem xét hoạt động, bảo mật dữ liệu chủ yếu dựa vào mã hóa. Lưu ý: slide xếp sinh trắc vào các công nghệ kiểm soát truy cập, nhưng xác thực là dịch vụ cụ thể mà nó thực hiện trong hệ thống đó."
 },
 "425": {
  "p": "Nên cài mức truy cập mặc định là mức nào",
  "e": "Mức mặc định nên là No access (không có quyền), theo nguyên tắc mặc định từ chối và quyền tối thiểu: ban đầu không ai có quyền gì, sau đó chỉ cấp thêm đúng quyền cần cho công việc. Nếu mặc định cho đọc, ghi hoặc toàn quyền thì bất kỳ sai sót cấu hình nào cũng có thể làm lộ hoặc hỏng dữ liệu. Khi quên cấp quyền, người dùng chỉ bị bất tiện chứ hệ thống không mất an toàn."
 },
 "426": {
  "p": "Yếu tố nào sau đây được coi là hữu ích n",
  "e": "Theo ngân hàng đề, đáp án là system logs, tức nhật ký hệ thống (cụm đăng nhập hệ thống là dịch chưa chuẩn). Nhật ký ghi lại các lần truy cập, giúp phát hiện và lần theo dấu vết tấn công từ bên ngoài. Lưu ý: log chỉ giúp theo dõi, không trực tiếp chặn truy cập; sinh trắc học và Kerberos là các biện pháp xác thực, còn antivirus chống phần mềm độc hại. Slide không đề cập câu này."
 },
 "427": {
  "p": "Đối với Firewall lọc gói, hình thức tấn ",
  "e": "Ba kiểu tấn công kinh điển vào firewall lọc gói là: nhái địa chỉ IP (gửi gói mang địa chỉ nguồn nội bộ), tấn công đường đi nguồn (source routing, tự chỉ định tuyến đường để tránh kiểm soát) và tấn công từng mẫu nhỏ (tiny fragment, chia gói thật nhỏ để tách thông tin header mà luật lọc cần xét). Tấn công vượt firewall, tấn công giữa và tấn công biên không thuộc bộ ba này."
 },
 "428": {
  "p": "Sau khi một user đã được định danh (iden",
  "e": "Định danh chỉ là khai báo mình là ai, ví dụ nhập tên người dùng. Trước khi vào mạng, hệ thống phải xác thực khai báo đó là thật, thường bằng mật khẩu. Được phép truy cập với mức ưu tiên là bước trao quyền, diễn ra sau khi xác thực. Không cần người quản trị enable cho từng lần đăng nhập, và người dùng cũng không phải tự nhập user ID đã mã hóa."
 },
 "429": {
  "p": "Đặc tính nào của các thiết bị mạng như r",
  "e": "Router và switch có thể cấu hình danh sách điều khiển truy cập (ACL) gồm các luật cho phép hoặc từ chối lưu lượng theo địa chỉ, giao thức, cổng, nhờ đó điều khiển truy cập dữ liệu trên mạng. Cập nhật firmware chỉ nâng cấp phần mềm của thiết bị, DNS dùng để phân giải tên miền. Tường lửa thường là thiết bị hoặc phần mềm riêng, không phải đặc tính sẵn có của router hay switch nói chung."
 },
 "430": {
  "p": "Hệ thống nào được cài đặt trên Host để c",
  "e": "H-IDS (Host-based IDS) được cài trên host, phân tích các sự kiện xảy ra trong hệ thống hoặc dịch vụ để phát hiện xâm nhập cho chính host đó; OSSEC là một ví dụ. N-IDS giám sát lưu lượng của cả mạng hoặc một phần mạng, ví dụ Snort. Network sniffer chỉ bắt gói tin, còn VPN tạo kênh truyền an toàn, cả hai đều không phải hệ thống phát hiện xâm nhập."
 },
 "431": {
  "p": "Một hệ thống điều khiển truy nhập có thể",
  "e": "Hệ thống điều khiển truy nhập được cấu thành từ ba dịch vụ: xác thực (xác minh thông tin nhận dạng), trao quyền (xác định tài nguyên được phép truy nhập) và quản trị (thêm, bớt, sửa tài khoản và quyền). Đăng nhập chỉ là thao tác của người dùng, không phải dịch vụ cấu thành. Kiểm toán là hoạt động hữu ích để theo dõi nhưng không thuộc bộ ba mà bài học nêu."
 },
 "432": {
  "p": "Đâu là các tính năng của kiểm soát truy ",
  "e": "Slide nêu bốn kỹ thuật kiểm soát của tường lửa: kiểm soát dịch vụ, kiểm soát hướng, kiểm soát người dùng và kiểm soát hành vi. Cặp dịch vụ và hướng nằm trọn trong danh sách này. Các cặp khác lẫn những thứ không thuộc danh sách như tin tặc, phần mềm; riêng virus và malware thì tường lửa không thể ngăn chặn việc vận chuyển các file bị nhiễm."
 },
 "433": {
  "p": "Tìm phát biểu đúng về phát hiện xâm nhập",
  "e": "Phương pháp dựa trên chữ ký so khớp với mẫu của các tấn công đã biết nên phát hiện chúng hiệu quả và ít báo nhầm, còn phương pháp dựa trên bất thường có tỷ lệ cảnh báo sai tương đối cao, vì hành vi lạ chưa chắc là tấn công. Do đó không thể nói chữ ký thấp hơn hay hai cách tương đương. Đổi lại, phương pháp chữ ký không phát hiện được tấn công mới."
 },
 "434": {
  "p": "Điểm khác nhau chính giữa các hệ thống n",
  "e": "Hai hệ thống giống nhau về chức năng giám sát. IPS thường đặt giữa đường truyền thông nên có thể chủ động ngăn chặn tấn công bị phát hiện, còn IDS chủ yếu giám sát và cảnh báo, không chủ động ngăn chặn. Nói một bên phát hiện và ngăn chặn tốt hơn bên kia là sai trọng tâm, vì IDS vốn không ngăn chặn. Chi phí không phải tiêu chí phân biệt chính."
 },
 "435": {
  "p": "Khi thực hiện triển khai HIDS khó khăn g",
  "e": "HIDS cài trên từng host nên chỉ thấy sự kiện của host đó, tầm nhìn về toàn mạng bị giới hạn; đồng thời phải hỗ trợ nhiều hệ điều hành khác nhau trên các máy trong mạng. Đây là hai khó khăn đặc trưng khi triển khai. Cập nhật bản vá là việc chung của mọi phần mềm, còn chi phí lắp đặt và việc cài lại khi đổi hệ điều hành không phải khó khăn đặc trưng được nhắc tới."
 },
 "436": {
  "p": "Qui trình xác thực nào sử dụng nhiều hơn",
  "e": "Xác thực đa yếu tố (multi-factor) theo đúng tên gọi là quy trình dùng từ hai yếu tố khác loại trở lên: cái bạn biết, cái bạn có, bạn là ai. Sinh trắc học chỉ là một yếu tố, Kerberos là giao thức xác thực dựa trên vé. Thẻ thông minh dùng cùng PIN là một ví dụ của xác thực hai yếu tố, nhưng bản thân thẻ chỉ là một yếu tố, không phải tên của quy trình."
 },
 "437": {
  "p": "Tường lửa lọc gói có thể lọc các thông t",
  "e": "Tường lửa lọc gói xét từng gói dựa trên các trường trong header như địa chỉ IP nguồn và đích, số hiệu cổng TCP/UDP, kiểu thông điệp ICMP, các bit SYN và ACK. Nói chỉ lọc địa chỉ IP là thiếu vì còn cổng và giao thức. Nó không xem xét payload; kiểm tra dữ liệu ứng dụng là việc của cổng ứng dụng (application-level gateway)."
 },
 "438": {
  "p": "Trong bộ chuẩn ISO/IEC 27000, chuẩn chuy",
  "e": "Trong bộ chuẩn ISO/IEC 27000, chuẩn mang số 27005 chuyên về quản lý rủi ro an toàn thông tin. Các chuẩn còn lại có mục đích khác: 27003 hướng dẫn triển khai hệ thống quản lý an toàn thông tin (ISMS), 27004 nói về đo lường, đánh giá hiệu quả quản lý, còn 27006 đưa ra yêu cầu đối với các tổ chức đánh giá và chứng nhận ISMS. Khi làm bài, hãy nhớ theo số hiệu chuẩn thay vì theo năm."
 },
 "439": {
  "p": "Tài sản an toàn thông tin gồm:",
  "e": "Tài sản an toàn thông tin gồm phần cứng (máy chủ, thiết bị mạng), phần mềm (hệ điều hành, phần mềm máy chủ dịch vụ) và thông tin (thông tin khách hàng, nhà cung cấp, hoạt động kinh doanh). Tổ hợp hệ điều hành, ứng dụng và cơ sở dữ liệu thiếu phần cứng; tổ hợp phần cứng, mạng và dữ liệu thiếu phần mềm. Con người, quy trình và công nghệ là các yếu tố để đảm bảo an toàn, không phải cách phân loại tài sản này."
 },
 "440": {
  "p": "Mục đích của phương pháp đường cơ sở tro",
  "e": "Phương pháp đường cơ sở thực thi các kiểm soát an ninh ở mức cơ bản dựa trên ba nguồn: các tài liệu cơ bản, các quy tắc thực hành và các thực tế tốt nhất của ngành đã được áp dụng. Phương pháp này không đòi hỏi đánh giá rủi ro chính thức nên không dựa vào báo cáo đánh giá rủi ro. Biện pháp xử lý rủi ro và kiểm soát kỹ thuật là thứ được triển khai, không phải căn cứ để dựa vào."
 },
 "441": {
  "p": "Chuẩn ISO 27001 cung cấp các thông tin đ",
  "e": "ISO 27001 cung cấp các thông tin để thực thi các yêu cầu của ISO/IEC 27002 và cài đặt một hệ thống quản lý an toàn thông tin (ISMS). Đây là chuẩn về quản lý, nêu các phần việc phải thực hiện chứ không chỉ rõ cách thức thực hiện. Vì vậy các mô tả chỉ gồm kiểm thử xâm nhập, danh mục thuật toán mật mã hay kỹ thuật triển khai tường lửa và IDS đều quá hẹp và sai mục đích của chuẩn."
 },
 "442": {
  "p": "Điểm khác biệt chính của Luật (Law) và C",
  "e": "Luật luôn bắt buộc, còn với chính sách, việc thiếu hiểu biết chính sách là một cách bào chữa chấp nhận được; do đó tổ chức phải phổ biến chính sách và để nhân viên cam kết tuân thủ. Nói thiếu hiểu biết về luật có thể được coi là bào chữa là đảo ngược hai khái niệm. Luật cũng không phải khuyến nghị, và chính sách do tổ chức ban hành cho nội bộ, còn luật do Quốc hội ban hành."
 },
 "443": {
  "p": "Bước đầu tiên cần thực hiện khi phân tíc",
  "e": "Khi phân tích chi tiết rủi ro, trước hết phải mô tả đặc điểm hệ thống: phạm vi, các thành phần và tài sản cần bảo vệ. Có thông tin đó mới nhận dạng được mối đe dọa, lỗ hổng, rồi xác định xác suất và hậu quả của rủi ro. Xác định biện pháp kiểm soát, lựa chọn công nghệ bảo mật, đề xuất kiểm soát hay đào tạo nhân sự đều dựa trên kết quả đánh giá nên phải thực hiện sau."
 },
 "444": {
  "p": "Đâu là một nhược điểm của phương pháp ph",
  "e": "Phân tích chi tiết rủi ro là phương pháp đánh giá toàn diện, chính thức, nên tốn nhiều thời gian, nguồn lực, cần chuyên gia trình độ cao và có thể làm chậm việc đưa ra biện pháp xử lý. Kết quả dễ phụ thuộc quan điểm cá nhân là nhược điểm của phương pháp không chính thức. Không xem xét kỹ điều kiện nảy sinh rủi ro ở từng tổ chức và phù hợp với hệ thống quy mô nhỏ là đặc điểm của phương pháp đường cơ sở."
 },
 "445": {
  "p": "Phương pháp kết hợp tiếp cận đánh giá rủ",
  "e": "Phương pháp kết hợp dùng các thành phần của ba phương pháp: đường cơ sở, không chính thức và phân tích chi tiết. Trình tự là áp dụng đường cơ sở cho toàn bộ hệ thống, xem xét các thành phần rủi ro cao hoặc trọng yếu theo phương pháp không chính thức, rồi đánh giá toàn diện ở mức chi tiết. Các tổ hợp có phương pháp tích hợp đều sai vì đây không phải một trong các phương pháp tiếp cận đánh giá rủi ro được nêu."
 },
 "446": {
  "p": "Một trong các tài sản ATTT quan trọng nh",
  "e": "Theo ngân hàng đề, cơ sở dữ liệu khách hàng là tài sản quan trọng nhất, vì chứa thông tin định danh và tài chính của khách hàng, nếu lộ sẽ gây thiệt hại lớn về uy tín và pháp lý. Máy chủ, mạng, phần cứng và phần mềm chủ yếu là phương tiện lưu trữ, xử lý và có thể thay thế. Lưu ý: cơ sở dữ liệu giao dịch cũng là tài sản tối quan trọng của ngân hàng, nên câu này có thể gây tranh luận."
 },
 "447": {
  "p": "Hai bước quan trọng của phân tích chi ti",
  "e": "Phân tích chi tiết rủi ro gồm các giai đoạn: nhận dạng tài sản, nhận dạng mối đe dọa và lỗ hổng, xác định xác suất và hậu quả của rủi ro, rồi lựa chọn biện pháp xử lý. Thực thi và Thực thi tiếp tục thuộc nội dung thực thi quản lý an toàn thông tin. Thực thi các yêu cầu của ISO/IEC 27002 và cài đặt ISMS là mục đích của ISO 27001, còn tính bắt buộc của luật so với chính sách thuộc phần pháp luật."
 },
 "448": {
  "p": "Câu hỏi đầu tiên cần được trả lời chính ",
  "e": "Quản lý an toàn thông tin phải trả lời ba câu hỏi: những tài sản nào cần được bảo vệ, những đe dọa nào có thể có đối với các tài sản này, và những biện pháp nào có thể thực hiện để ứng phó. Phải biết cần bảo vệ cái gì thì mới xét được đe dọa và biện pháp. Chọn tường lửa, thuật toán mã hóa hay nhà cung cấp Internet là chuyện kỹ thuật cụ thể, chỉ đặt ra sau đó."
 },
 "449": {
  "p": "Hai nội dung chính của pha lập kế hoạch ",
  "e": "Pha lập kế hoạch (Plan) của ISO/IEC 27001:2005 mở đầu bằng việc đề ra phạm vi của ISMS và đề ra chính sách của ISMS, sau đó mới đến hướng tiếp cận đánh giá rủi ro, nhận dạng, đánh giá rủi ro và lựa chọn kiểm soát. Chính sách mật khẩu, chính sách email, cấu hình tường lửa, IDS hay kế hoạch sao lưu, phục hồi là các biện pháp cụ thể, không phải nội dung chính của pha này."
 },
 "450": {
  "p": "Kiểm soát (control) an toàn thông tin là",
  "e": "Kiểm soát an toàn thông tin là phương tiện để quản lý rủi ro: chính sách, thủ tục, biện pháp tổ chức hoặc kỹ thuật được áp dụng nhằm đưa rủi ro về mức chấp nhận được. Giảm chi phí vận hành, tăng hiệu năng hệ thống hay tăng tốc độ truyền thông là mục tiêu của vận hành công nghệ thông tin; trên thực tế nhiều kiểm soát còn làm tăng chi phí hoặc giảm bớt hiệu năng."
 },
 "451": {
  "p": "Đâu không phải là một phương pháp tiếp c",
  "e": "Các phương pháp tiếp cận đánh giá rủi ro gồm bốn loại: phương pháp đường cơ sở (Baseline), phương pháp không chính thức (Informal), phương pháp phân tích chi tiết rủi ro (Detailed risk analysis) và phương pháp kết hợp (Combined). Không có phương pháp mang tên tích hợp. Tên này dễ gây nhầm với phương pháp kết hợp, vốn phối hợp các thành phần của ba phương pháp kia."
 },
 "452": {
  "p": "Đâu không phải là một câu hỏi cần trả lờ",
  "e": "Quản lý an toàn thông tin phải trả lời ba câu hỏi: những tài sản nào cần được bảo vệ, những đe dọa nào có thể có đối với các tài sản này, và những biện pháp nào có thể thực hiện để ứng phó với các đe dọa đó. Câu hỏi về lỗ hổng đã bị khai thác thành công không nằm trong ba câu này; nó thuộc việc điều tra, xử lý sự cố đã xảy ra."
 },
 "453": {
  "p": "Các nội dung chính của Thực thi quản lý ",
  "e": "Theo ngân hàng đề, thực thi quản lý an toàn thông tin gồm hai nội dung: Thực thi (Implementation), tức triển khai các kiểm soát đã chọn, và Thực thi tiếp tục (Implementation follow-up), tức duy trì, theo dõi sau triển khai. Đánh giá và chứng nhận hay giám sát và kiểm thử không phải cặp nội dung này. Lưu ý: slide chương 1 lại chia thực thi quản lý thành lập kế hoạch, thực thi kế hoạch, giám sát kết quả và thực hiện các kiểm soát."
 },
 "454": {
  "p": "Đánh giá rủi ro với mỗi tài sản an toàn ",
  "e": "Đánh giá rủi ro yêu cầu mỗi tài sản của tổ chức được xem xét, nhận dạng các rủi ro có thể có và đánh giá mức rủi ro; đây là cơ sở để xác định mức rủi ro chấp nhận được. Mua sắm thiết bị an ninh, cài đặt tường lửa, IDS/IPS hay lựa chọn giải thuật mã hóa là các biện pháp xử lý, kiểm soát rủi ro, chỉ được đề ra sau khi đã có kết quả đánh giá."
 },
 "455": {
  "p": "Quản lý an toàn thông tin là một tiến tr",
  "e": "Quản lý an toàn thông tin là một tiến trình nhằm đảm bảo các tài sản quan trọng của cơ quan, tổ chức, doanh nghiệp được bảo vệ đầy đủ với chi phí phù hợp. Mục tiêu là cân đối giữa mức bảo vệ và chi phí, không phải chi phí thấp nhất hay tối ưu hiệu năng. Mã hóa mọi nơi mọi lúc và sao lưu hàng ngày chỉ là các biện pháp kỹ thuật cụ thể, không phải mục đích của quản lý."
 },
 "456": {
  "p": "Hiệp hội ATTT Việt Nam đã công bố Bộ Qui",
  "e": "Hiệp hội An toàn thông tin Việt Nam công bố Bộ Qui tắc ứng xử ATTT vào đầu năm 2015, đưa ra một số quy tắc và khuyến nghị về những việc không được làm cho các thành viên và nhân viên hoạt động trong lĩnh vực này. Các mốc khác dễ nhầm với sự kiện quốc tế trong bài: 1986 là năm của đạo luật Computer Fraud and Abuse Act, 2001 là năm của USA PATRIOT Act và công ước chống tội phạm mạng của Hội đồng châu Âu."
 },
 "457": {
  "p": "Luật an ninh mạng tại Việt Nam bắt đầu c",
  "e": "Luật An ninh mạng của Việt Nam được Quốc hội thông qua vào tháng 6 năm 2018 và có hiệu lực từ ngày 01/01/2019. Các mốc đầu năm 2020, 2021 và 2022 đều muộn hơn thời điểm luật này có hiệu lực. Lưu ý: câu hỏi nói về luật năm 2018 theo bài giảng; đến năm 2026 luật này đã được thay thế bằng Luật An ninh mạng mới."
 },
 "458": {
  "p": "Luật An toàn thông tin mạng được ban hàn",
  "e": "Luật An toàn thông tin mạng được Quốc hội thông qua vào tháng 11 năm 2015. Tháng 7 năm 2016 dễ gây nhầm vì đó là thời điểm luật bắt đầu có hiệu lực (01/7/2016), không phải thời điểm ban hành. Tháng 01 năm 2019 là lúc Luật An ninh mạng có hiệu lực, còn tháng 01 năm 2010 là thời điểm ban hành Quyết định 63/QĐ-TTg. Lưu ý: đến năm 2026 luật này đã được thay thế bằng Luật An ninh mạng mới."
 },
 "459": {
  "p": "Chuẩn ISO/IEC 27001:2005 đề ra một chu t",
  "e": "ISO/IEC 27001:2005 cung cấp chi tiết để thực hiện chu trình Plan-Do-Check-Act (PDCA): lập kế hoạch, thực hiện, kiểm tra rồi hành động cải tiến. Trật tự này có tính logic: phải có kế hoạch mới thực hiện, phải thực hiện mới có kết quả để kiểm tra, và kết quả kiểm tra là cơ sở để sửa chữa, cải tiến. Các chuỗi đặt Do trước Plan hoặc đặt Act trước Check đều làm sai trật tự đó."
 },
 "460": {
  "p": "Quyết định 63/QĐ-TTg của CP: \"Phê duyệt ",
  "e": "Quyết định 63/QĐ-TTg của Thủ tướng Chính phủ, phê duyệt Quy hoạch phát triển an toàn thông tin số quốc gia đến năm 2020, được ban hành ngày 13/01/2010. Dễ nhầm với năm 2011 vì đó là năm ban hành Chỉ thị số 897/CT-TTg về tăng cường triển khai các hoạt động đảm bảo an toàn thông tin số. Năm 2012 gắn với Nghị định số 77/2012/NĐ-CP về chống thư rác, còn năm 2009 không khớp với ngày ban hành của quyết định."
 },
 "461": {
  "p": "Quản lý rủi ro an toàn thông tin bao gồm",
  "e": "Quản lý rủi ro đi theo trình tự: nhận dạng các rủi ro đối với tài sản, đánh giá mức rủi ro, rồi thực thi các biện pháp quản lý, kỹ thuật để đưa rủi ro về mức chấp nhận được. Bộ ba có bước xóa bỏ không phù hợp vì mục tiêu là giảm rủi ro tới mức chấp nhận được chứ không loại bỏ hoàn toàn. Hai bộ ba xoay quanh giám sát, kiểm tra đều thiếu bước nhận dạng và đánh giá rủi ro."
 }
};
