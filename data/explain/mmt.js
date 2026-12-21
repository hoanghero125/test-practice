// Giải thích đáp án môn Mạng máy tính, theo số câu. p = đầu câu hỏi (kiểm tra khớp), e = lời giải thích.
window.EXPLAIN_DATA = window.EXPLAIN_DATA || {};
window.EXPLAIN_DATA.mmt = {
 "1": {
  "p": "Computer networks are designed and imple",
  "e": "Mạng máy tính được thiết kế theo kiến trúc phân tầng (layered architecture): mỗi tầng đảm nhận một nhóm chức năng, dùng dịch vụ của tầng dưới và cung cấp dịch vụ cho tầng trên (ví dụ mô hình OSI 7 tầng, TCP/IP). Phân tầng giúp chia nhỏ hệ thống phức tạp, dễ thiết kế, bảo trì và thay thế từng phần. \"Many tiers\", \"By classes\", \"As a set\" không phải cách tiếp cận chuẩn để mô tả kiến trúc mạng."
 },
 "2": {
  "p": "What benefits do we get from using a com",
  "e": "Cả ba lợi ích đều đúng: mạng cho phép chia sẻ tài nguyên (ổ đĩa, cơ sở dữ liệu, máy in, phần mềm), cho phép quản lý tập trung (tài khoản, dữ liệu, bảo mật), và cho phép tận dụng năng lực xử lý của các máy đang rảnh để cùng giải quyết công việc lớn (xử lý phân tán). Vì vậy phương án \"All of the above\" là đúng."
 },
 "3": {
  "p": "The basic unit for measuring data transm",
  "e": "Tốc độ truyền dữ liệu là lượng bit truyền được trong một đơn vị thời gian nên đơn vị cơ bản là bps (bits per second), kèm các bội số kbps, Mbps, Gbps. \"bit\" và \"byte\" chỉ là đơn vị đo lượng dữ liệu, không có yếu tố thời gian. \"Hz\" là đơn vị tần số, dùng để đo băng thông theo nghĩa dải tần của tín hiệu chứ không phải tốc độ dữ liệu."
 },
 "4": {
  "p": "When data moves from one computer system",
  "e": "Khi dữ liệu đi từ máy này sang máy khác, nó đi xuống qua các tầng ở máy gửi, mỗi tầng thêm header (và có thể trailer) của mình, gọi là đóng gói (encapsulation); máy nhận làm ngược lại (decapsulation). Đây là quá trình bắt buộc theo mô hình phân tầng. Phân tích, nén hay lọc dữ liệu chỉ là xử lý tùy chọn, không phải bước bắt buộc của mọi lần truyền."
 },
 "5": {
  "p": "Networks that use different protocols ar",
  "e": "Gateway (cổng nối) là thiết bị kết nối các mạng dùng giao thức khác nhau, có khả năng chuyển đổi giao thức (có thể ở nhiều tầng, tới tầng ứng dụng). Repeater chỉ khuếch đại, tái tạo tín hiệu ở tầng vật lý. SONET là chuẩn truyền dẫn quang, không phải thiết bị. Router kết nối các mạng ở tầng mạng nhưng các mạng đó thường cùng dùng một giao thức tầng mạng (như IP), không chuyển đổi giữa các bộ giao thức khác nhau."
 },
 "6": {
  "p": "A disadvantage of the star topology is:",
  "e": "Trong mạng hình sao, mỗi nút phải có một sợi cáp riêng chạy tới nút trung tâm (hub/switch), nên tổng chiều dài cáp lớn: đây là nhược điểm chính. Ngược lại, mạng sao dễ lắp đặt, dễ bảo trì, dễ mở rộng hay thay đổi; một sợi cáp hỏng chỉ ảnh hưởng đến đúng nút nối với nó, không ảnh hưởng các nút khác."
 },
 "7": {
  "p": "A characteristic of the bus topology is:",
  "e": "Mạng bus (dạng tuyến) có các nút cùng nối vào một môi trường truyền vật lý dùng chung (một đường trục cáp), tín hiệu do một nút phát sẽ lan tới mọi nút. Nối vào nút trung tâm là mạng sao; nối trực tiếp từng cặp với nhau là mạng lưới (mesh); mỗi nút nối với hai nút kề là mạng vòng (ring)."
 },
 "8": {
  "p": "In circuit switching, before exchanging ",
  "e": "Chuyển mạch kênh (circuit switching) phải thiết lập trước một đường kết nối vật lý dành riêng (dedicated) giữa hai bên; tài nguyên trên đường đó được giữ cho cuộc gọi suốt thời gian kết nối, như mạng điện thoại truyền thống. Kết nối ảo, đường ảo hay đường logic là khái niệm của chuyển mạch gói (ví dụ virtual circuit), không phải đặc trưng của chuyển mạch kênh."
 },
 "9": {
  "p": "Independent LANs, WANs and MANs are inte",
  "e": "Để liên kết các mạng LAN, MAN, WAN độc lập thành một liên mạng (internetwork), thiết bị kết nối (như router) phải thực hiện chức năng định tuyến (routing): chọn đường đi cho gói tin qua các mạng tới đích. Kiểm soát lỗi, kiểm soát luồng và điều khiển liên kết là chức năng của tầng liên kết dữ liệu (trên từng chặng) hoặc tầng giao vận (giữa hai đầu cuối); kiểm soát lưu lượng và đồng bộ cũng không phải chức năng đặc trưng của việc liên kết các mạng."
 },
 "10": {
  "p": "UTP Cat5e cable uses which connector?",
  "e": "Cáp UTP Cat5e dùng đầu nối RJ-45 (8 chân, 8P8C), là đầu nối chuẩn cho Ethernet trên cáp xoắn đôi. BNC là đầu nối cho cáp đồng trục; ST là đầu nối cáp quang; \"RJ-58\" không phải đầu nối của cáp xoắn đôi (dễ nhầm với tên cáp đồng trục RG-58)."
 },
 "11": {
  "p": "How many twisted pairs does a UTP Cat5e ",
  "e": "Cáp UTP Cat5e gồm 4 cặp dây xoắn, tức 8 sợi đồng, khớp với 8 chân của đầu RJ-45. Fast Ethernet (100BASE-TX) chỉ dùng 2 cặp, còn Gigabit Ethernet (1000BASE-T) dùng cả 4 cặp. \"8\" là số sợi dây chứ không phải số cặp; \"2\" và \"6\" đều sai."
 },
 "12": {
  "p": "An important characteristic of the clien",
  "e": "Cả hai mô tả đều đúng nên phương án \"Both … are correct\" là đúng. Mô tả client-server có tính phân cấp (client gửi yêu cầu, server trả lời) là đúng. Mô tả server luôn hoạt động, có địa chỉ IP cố định, thường đặt trong data center để mở rộng; client có thể kết nối không liên tục, có IP động, chỉ giao tiếp với server và không giao tiếp trực tiếp với nhau cũng đúng theo slide chương 2."
 },
 "13": {
  "p": "Which statement is correct about point-t",
  "e": "Theo định nghĩa trong giáo trình, mạng điểm-điểm (point-to-point) là mạng trong đó các cặp nút được nối với nhau theo một hình học (topology) xác định. Việc các nút trung gian nhận, lưu tạm và chuyển tiếp (store-and-forward) là cách mạng này vận hành, được nêu như hệ quả của định nghĩa đó. \"Broadcast network\" sai vì mạng quảng bá là kiểu ngược lại: mọi nút dùng chung một môi trường truyền."
 },
 "14": {
  "p": "Which statement is correct about a disad",
  "e": "Theo ngân hàng đề, nhược điểm của mạng điểm-điểm là hiệu suất sử dụng đường truyền thấp và chiếm dụng nhiều tài nguyên, vì mỗi liên kết chỉ phục vụ một cặp nút và các nút trung gian phải lưu trữ, chuyển tiếp. \"Low probability of collisions\" là ưu điểm chứ không phải nhược điểm. \"Low data exchange rate\" không phải đặc trưng được nêu."
 },
 "15": {
  "p": "Which statement is correct about a chara",
  "e": "Mạng quảng bá (broadcast) có tất cả các nút cùng truy nhập chung một môi trường truyền vật lý; dữ liệu một nút phát đi thì mọi nút khác đều nhận được. Nối từng cặp nút theo hình học xác định và nút trung gian lưu-chuyển tiếp là đặc điểm của mạng điểm-điểm. Vì dùng chung môi trường nên mạng quảng bá có khả năng xung đột (collision) cao, không phải thấp."
 },
 "16": {
  "p": "Which statement is correct about circuit",
  "e": "Chuyển mạch kênh hoạt động qua ba giai đoạn: thiết lập kết nối vật lý giữa hai bên, truyền dữ liệu, rồi giải phóng kết nối. Kết nối logic là đặc điểm của chuyển mạch gói (mạch ảo). Hai phương án chỉ có truyền dữ liệu hoặc chỉ có thiết lập/giải phóng kết nối đều thiếu giai đoạn."
 },
 "17": {
  "p": "Which statement is correct about packet-",
  "e": "Theo giáo trình, trong mạng chuyển mạch gói, các gói tin được truyền qua các liên kết logic hướng tới đích, và nhiều gói (của nhiều người dùng) có thể dùng chung một đường truyền cùng lúc (ghép kênh thống kê). Ý cuối này là điểm khác biệt với chuyển mạch kênh, nơi tài nguyên được dành riêng. \"Physical connections\" là đặc điểm chuyển mạch kênh; hai phương án còn lại chỉ nêu một phần, chưa đầy đủ như phương án được chọn."
 },
 "18": {
  "p": "Which statement is correct about the phy",
  "e": "Cấu trúc vật lý của mạng là cách bố trí, nối kết các nút với nhau, tức hình trạng mạng (network topology) như bus, star, ring, mesh. Giao thức là quy tắc truyền thông (phần logic), dịch vụ mạng là chức năng mạng cung cấp; môi trường truyền chỉ là một thành phần (cáp, sóng), không mô tả cấu trúc tổng thể."
 },
 "19": {
  "p": "The Internet is:",
  "e": "Theo slide chương 1, Internet là \"network of networks\": mạng của các mạng, gồm các ISP và mạng con được liên kết với nhau. Các mô tả \"máy tính toàn cầu nối bằng TCP/IP\", \"mạng diện rộng\" hay \"mạng máy tính toàn cầu\" chỉ nêu một khía cạnh, không thể hiện được bản chất liên kết nhiều mạng độc lập của Internet."
 },
 "20": {
  "p": "When a fault occurs in a star LAN:",
  "e": "Trong mạng LAN hình sao, mỗi trạm có đường nối riêng tới nút trung tâm, nên khi một trạm (hoặc cáp của nó) bị lỗi thì chỉ riêng trạm đó bị ảnh hưởng, các trạm khác vẫn hoạt động. Toàn hệ thống chỉ ngừng nếu chính nút trung tâm hỏng, nên \"The whole system stops\" không đúng với lỗi thông thường; còn \"chỉ một phần hệ thống\" hay \"không ảnh hưởng toàn hệ thống\" kém chính xác hơn."
 },
 "21": {
  "p": "In a star topology, if one station stops",
  "e": "Mỗi trạm trong mạng sao có kết nối độc lập tới nút trung tâm, nên một trạm ngừng hoạt động không ảnh hưởng tới đường truyền của các trạm khác; chúng vẫn làm việc bình thường. Chỉ khi nút trung tâm (hub/switch) hỏng thì toàn mạng mới ngừng. Do đó các ý \"tất cả ngừng\" hay \"hoạt động không ổn định\" đều sai."
 },
 "22": {
  "p": "Which topology gives every pair of devic",
  "e": "Mạng lưới (mesh, dạng full mesh) có liên kết vật lý trực tiếp giữa mọi cặp thiết bị; với n nút cần n(n-1)/2 liên kết. Mạng sao nối mọi nút về nút trung tâm, mạng bus dùng chung một đường trục, mạng phân cấp (hierarchical) nối theo dạng cây, nên đều không có liên kết trực tiếp giữa mọi cặp."
 },
 "23": {
  "p": "In principle, which UTP Cat5e cable conn",
  "e": "Hai PC là thiết bị cùng loại (cùng dùng chân phát/thu giống nhau), nên về nguyên tắc phải dùng cáp chéo (crossover) để nối chân phát của máy này vào chân thu của máy kia. Cáp thẳng (straight-through) dùng cho thiết bị khác loại như PC với switch. Cáp rollover dùng để nối cổng console của router/switch. (Các card mạng hiện đại có Auto-MDIX nên tự xử lý, nhưng câu hỏi hỏi theo nguyên tắc.)"
 },
 "24": {
  "p": "Which result is NOT correct?",
  "e": "Đổi 111 sang nhị phân: 111 = 64 + 32 + 8 + 4 + 2 + 1\n= 01101111.\nCòn 01110011 = 64 + 32 + 16 + 2 + 1 = 115, nên kết quả này sai.\nKiểm tra các kết quả còn lại đều đúng:\n163 = 128 + 32 + 2 + 1 = 10100011\n125 = 64 + 32 + 16 + 8 + 4 + 1 = 01111101\n178 = 128 + 32 + 16 + 2 = 10110010"
 },
 "25": {
  "p": "Which network type is limited to a build",
  "e": "LAN (Local Area Network) là mạng cục bộ, phạm vi nhỏ như một phòng, một tòa nhà hay một khu cơ quan. MAN phủ một thành phố, WAN phủ một quốc gia hoặc châu lục, GAN (Global Area Network) phủ toàn cầu."
 },
 "26": {
  "p": "In terms of bit error rate on the link, ",
  "e": "Theo ngân hàng đề, WAN có tỷ lệ lỗi bit cao nhất: đường truyền của WAN dài, đi qua nhiều môi trường và thiết bị trung gian, chịu nhiều suy hao và nhiễu hơn. LAN có đường truyền ngắn, chất lượng cao nên tỷ lệ lỗi thấp nhất; MAN ở mức trung gian. Internet là liên mạng gồm nhiều loại mạng, không phải một loại đường truyền riêng để so sánh."
 },
 "27": {
  "p": "When data moves from one computer system",
  "e": "Dữ liệu đi qua mạng phải được đóng gói (encapsulation): ở máy gửi, mỗi tầng thêm header của mình (segment, packet, frame rồi thành bit), máy nhận bóc tách ngược lại (decapsulation). Phân tích, lọc hay kiểm thử dữ liệu không phải bước bắt buộc của quá trình truyền."
 },
 "28": {
  "p": "When networking two computers, which cab",
  "e": "Nối trực tiếp hai máy tính (hai thiết bị cùng loại) thì dùng cáp UTP chéo (crossover), để chân phát của máy này nối vào chân thu của máy kia. Cáp UTP thẳng dùng giữa thiết bị khác loại như PC với switch. Cáp quang và STP không phải lựa chọn thông dụng cho việc nối trực tiếp hai PC."
 },
 "29": {
  "p": "The rules that govern computer communica",
  "e": "Giao thức (protocol) là tập quy tắc quy định khuôn dạng, thứ tự thông điệp trao đổi và hành động khi gửi/nhận giữa các thực thể truyền thông, đúng như định nghĩa trong slide chương 1. Dịch vụ là chức năng mạng cung cấp, hệ điều hành mạng là phần mềm quản lý, thiết bị mang tín hiệu là phần cứng; không cái nào là \"quy tắc\"."
 },
 "30": {
  "p": "Two different kinds of computers can com",
  "e": "Hai máy khác loại (phần cứng, hệ điều hành khác nhau) vẫn trao đổi được nếu cùng tuân theo một bộ giao thức chung, ở đây là TCP/IP, bộ giao thức của Internet. Không cần cùng hệ điều hành mạng hay cùng phần cứng. OSI chỉ là mô hình tham chiếu để mô tả, bản thân nó không phải bộ giao thức đang được triển khai rộng rãi."
 },
 "31": {
  "p": "To connect two computers, we can use:",
  "e": "Có nhiều cách nối hai máy tính: qua hub, qua switch (mỗi máy cắm cáp thẳng vào thiết bị), hoặc nối trực tiếp bằng cáp (cáp chéo). Cả ba cách đều cho phép hai máy truyền thông nên phương án \"All of the above\" đúng."
 },
 "32": {
  "p": "Decimal 125 in binary is:",
  "e": "125 = 64 + 32 + 16 + 8 + 4 + 1\n= 0·128 + 1·64 + 1·32 + 1·16 + 1·8 + 1·4 + 0·2 + 1·1 = 01111101.\nCác số còn lại: 01101111 = 111, 01011111 = 95, 11111010 = 250, đều không bằng 125."
 },
 "33": {
  "p": "Which binary number equals 164?",
  "e": "164 = 128 + 32 + 4\n= 1·128 + 0·64 + 1·32 + 0·16 + 0·8 + 1·4 + 0·2 + 0·1 = 10100100.\nCác số còn lại: 10010010 = 146, 11000100 = 196, 10101010 = 170."
 },
 "34": {
  "p": "Which devices operate at the Physical la",
  "e": "Hub và repeater hoạt động ở tầng vật lý: chúng chỉ khuếch đại/tái tạo tín hiệu và phát lại bit, không đọc địa chỉ. Switch hoạt động ở tầng liên kết dữ liệu (dựa vào địa chỉ MAC), router ở tầng mạng (dựa vào địa chỉ IP). Card mạng (NIC) thực hiện cả chức năng tầng liên kết dữ liệu (có địa chỉ MAC, đóng frame) nên không được xếp là thiết bị chỉ thuộc tầng vật lý."
 },
 "35": {
  "p": "The usual transmission media in computer",
  "e": "Môi trường truyền trong mạng gồm cả môi trường có dây (guided media) như cáp UTP, STP, cáp điện thoại, cáp quang, và môi trường không dây (unguided media) như hồng ngoại, sóng vô tuyến. Vì cả cáp và hồng ngoại đều là môi trường truyền thường dùng nên phương án \"All of the above\" đúng."
 },
 "36": {
  "p": "The components that make up a network ar",
  "e": "Một mạng gồm phần cứng (máy tính, hub, switch, card mạng, cáp) và phần mềm/quy tắc (giao thức) để các thiết bị trao đổi được với nhau. Thiếu thiết bị, đường truyền hay giao thức đều không thành mạng, nên phương án \"All of the above\" đúng."
 },
 "37": {
  "p": "Which characteristic distinguishes a cel",
  "e": "Điểm phân biệt cell với packet là cell có độ dài cố định (ví dụ cell ATM luôn 53 byte: 5 byte header + 48 byte dữ liệu), còn packet có độ dài thay đổi. Độ dài cố định giúp chuyển mạch bằng phần cứng nhanh và độ trễ dễ dự đoán. \"Cells are smaller\" không phải đặc điểm định nghĩa. Việc không có địa chỉ vật lý cũng không phân biệt được hai loại: header của cell ATM chỉ có định danh kênh ảo (VPI/VCI), còn packet tầng mạng như IP datagram cũng không mang địa chỉ vật lý. Packet thì không có độ dài cố định."
 },
 "38": {
  "p": "A protocol is:",
  "e": "Cả hai ý đều đúng nên phương án \"Both … are correct\" là đúng: giao thức là tập quy tắc cho phép các máy tính truyền thông với nhau, và giao thức là thành phần thiết yếu của mạng (không có giao thức chung thì các thiết bị không hiểu nhau dù đã nối vật lý)."
 },
 "39": {
  "p": "A LAN architecture (topology) can be:",
  "e": "Mạng LAN có thể dùng topology vòng (ring, ví dụ Token Ring), tuyến (bus, Ethernet đồng trục cũ), hình sao (star, Ethernet với switch), hoặc kết hợp các dạng này (ví dụ star-bus, mạng hỗn hợp). Vì vậy phương án nói có thể là bất kỳ dạng nào, đơn lẻ hoặc kết hợp, là đúng."
 },
 "40": {
  "p": "The binary value 11101101 in hexadecimal",
  "e": "Chia 8 bit thành hai nhóm 4 bit:\n1110 = 14 = E\n1101 = 13 = D\n=> 11101101 = ED (thập phân 237).\nCác giá trị còn lại: CB = 11001011, CF = 11001111, EC = 11101100, đều khác."
 },
 "41": {
  "p": "Which description fits a star network?",
  "e": "Mạng hình sao có một nút trung tâm (hub/switch) và tất cả các nút khác nối vào nút đó. Mọi nút nối trực tiếp với nhau là mạng mesh; mọi nút dùng chung một cáp là mạng bus. Cáp đồng trục là loại môi trường truyền, không mô tả topology sao."
 },
 "42": {
  "p": "Which cable type is the most widely used",
  "e": "Cáp UTP (Cat 5/5e/6) được dùng phổ biến nhất trong mạng LAN hiện nay vì rẻ, nhẹ, dễ lắp đặt và đủ tốc độ cho Fast/Gigabit Ethernet. Cáp đồng trục gần như không còn dùng cho LAN; STP đắt và khó thi công hơn, chỉ dùng nơi nhiễu cao; cáp quang chủ yếu dùng cho đường trục, khoảng cách xa."
 },
 "43": {
  "p": "Which network protocol is used in a loca",
  "e": "Trong mạng LAN có thể dùng nhiều bộ giao thức: TCP/IP (phổ biến nhất hiện nay), NetBIOS (dùng trong mạng Windows cũ), IPX/SPX (của Novell NetWare). Cả ba đều từng là giao thức của mạng cục bộ nên phương án \"All of the above\" đúng."
 },
 "44": {
  "p": "Which protocols are used over fiber opti",
  "e": "FDDI (Fiber Distributed Data Interface) là chuẩn mạng vòng kép chạy trên cáp quang; SONET (Synchronous Optical Network) là chuẩn truyền dẫn đồng bộ trên cáp quang. Do đó phương án gồm cả FDDI và SONET là đúng. Frame Relay là giao thức WAN tầng liên kết dữ liệu, không gắn riêng với cáp quang."
 },
 "45": {
  "p": "Internet standards are:",
  "e": "Theo slide chương 1, chuẩn Internet được xây dựng bởi IETF (Internet Engineering Task Force) và công bố dưới dạng RFC (Request for Comments). TCP và UDP là giao thức tầng giao vận; ACK và NAK là thông điệp báo nhận; FDM và TDM là kỹ thuật ghép kênh, không phải chuẩn/tổ chức chuẩn hóa Internet."
 },
 "46": {
  "p": "Bandwidth is:",
  "e": "Theo ngân hàng đề, băng thông (bandwidth) là tốc độ dữ liệu của đường truyền, đúng với cách slide Kurose dùng: \"R: link bandwidth (bps)\", tức khả năng truyền tối đa của liên kết tính bằng bit/giây. Suy hao (attenuation) và nhiễu điện từ (EMI) là các khái niệm khác. Lưu ý theo nghĩa vật lý của tín hiệu, băng thông còn được hiểu là dải tần số mà đường truyền đáp ứng được (đo bằng Hz)."
 },
 "47": {
  "p": "Throughput is:",
  "e": "Thông lượng (throughput) là tốc độ dữ liệu thực tế truyền được trên đường truyền (bit/giây), thường nhỏ hơn hoặc bằng tốc độ danh định vì phụ thuộc tắc nghẽn, liên kết nút cổ chai (bottleneck link). Dải tần số là băng thông theo nghĩa tín hiệu, suy yếu tín hiệu là attenuation, ảnh hưởng nhiễu bên ngoài là EMI."
 },
 "48": {
  "p": "Attenuation is:",
  "e": "Độ suy hao (attenuation) là độ đo sự suy yếu, mất năng lượng của tín hiệu khi truyền dọc đường truyền; cáp càng dài suy hao càng lớn, nên cần repeater để tái tạo tín hiệu. Tốc độ dữ liệu là throughput/bandwidth, dải tần là băng thông theo nghĩa tín hiệu, ảnh hưởng của nhiễu bên ngoài là EMI."
 },
 "49": {
  "p": "Electromagnetic interference (EMI) is:",
  "e": "Nhiễu điện từ (EMI, Electromagnetic Interference) là độ đo mức ảnh hưởng của nhiễu điện từ từ môi trường bên ngoài (động cơ, đường điện, thiết bị khác) lên tín hiệu truyền trên đường truyền. Cáp xoắn đôi có bọc (STP) và cáp quang chống EMI tốt hơn UTP. Các khái niệm còn lại là tốc độ dữ liệu, dải tần và suy hao."
 },
 "50": {
  "p": "Baseband transmission means:",
  "e": "Truyền dải cơ sở (baseband) dùng toàn bộ dung lượng (dải tần) của đường truyền cho một kênh duy nhất tại một thời điểm, tín hiệu thường là số, ví dụ Ethernet. Việc nhiều kênh chia sẻ băng thông của đường truyền là đặc điểm của truyền dải rộng (broadband)."
 },
 "51": {
  "p": "Broadband transmission means:",
  "e": "Truyền dải rộng (broadband) chia băng thông của đường truyền thành nhiều kênh (thường theo tần số, FDM), cho phép nhiều kênh truyền đồng thời, ví dụ mạng truyền hình cáp. Một kênh chiếm toàn bộ đường truyền là baseband; \"hai\" hay \"ba\" kênh là con số cụ thể không phải định nghĩa."
 },
 "52": {
  "p": "The order of the layers in the OSI refer",
  "e": "Mô hình OSI từ dưới lên gồm 7 tầng: Physical, Data Link, Network, Transport, Session, Presentation, Application. Các dãy còn lại sai vì dùng tên tầng không tồn tại (\"System\" thay cho Session, \"Transform\" thay cho Transport) hoặc đảo vị trí Presentation và Physical."
 },
 "53": {
  "p": "The order of the TCP/IP model layers fro",
  "e": "Mô hình TCP/IP 4 tầng từ trên xuống: Application, Transport, Internet, Network Access. Tầng Transport (TCP/UDP) phải nằm ngay dưới Application, tầng Internet (IP) nằm giữa Transport và Network Access. Các dãy còn lại đặt sai vị trí Internet, Transport hoặc Application."
 },
 "54": {
  "p": "The correct order of the data units (PDU",
  "e": "Theo quá trình đóng gói từ trên xuống: tầng ứng dụng tạo Data (message), tầng giao vận tạo Segment, tầng mạng tạo Packet (datagram), tầng liên kết tạo Frame, tầng vật lý truyền thành Bit. Vì vậy thứ tự đúng là Data, Segment, Packet, Frame, Bit; các dãy khác đảo vị trí Segment, Packet và Frame."
 },
 "55": {
  "p": "The OSI layers from top to bottom are:",
  "e": "Các tầng OSI từ trên xuống: Application, Presentation, Session, Transport, Network, Data Link, Physical. Các dãy còn lại sai vì đảo Network với Data Link, đảo Transport với Network, hoặc đảo Session với Transport."
 },
 "56": {
  "p": "The function of the Presentation layer i",
  "e": "Tầng trình diễn (Presentation) chuyển đổi dữ liệu từ dạng biểu diễn của người dùng/ứng dụng sang dạng biểu diễn chung của mạng (cú pháp chung), kèm mã hóa, nén khi cần, để hai hệ thống khác nhau hiểu được nhau. Chuyển cấu trúc thông tin thành frame là việc của tầng liên kết dữ liệu; định dạng packet thuộc tầng mạng; quản lý phiên liên lạc là tầng phiên (Session)."
 },
 "57": {
  "p": "The function of the Transport layer is:",
  "e": "Chức năng cốt lõi của tầng giao vận (Transport) là truyền thông tin đầu cuối-đầu cuối (end-to-end) giữa các tiến trình trên hai host, ví dụ TCP, UDP. Kiểm soát lỗi và kiểm soát luồng chỉ là một phần cách thực hiện (và cũng có ở tầng liên kết dữ liệu), nên chưa phải chức năng đặc trưng. Đóng gói hay phân đoạn dữ liệu là việc mà nhiều tầng đều làm."
 },
 "58": {
  "p": "The function of the Network layer is:",
  "e": "Chức năng đặc trưng của tầng mạng (Network layer) là định tuyến (routing): chọn đường đi cho gói tin từ nguồn đến đích qua nhiều router, kết hợp với chuyển tiếp (forwarding) tại từng router. \"Switching\" là khái niệm chung có ở nhiều nơi (chuyển mạch kênh, switch tầng liên kết; slide còn gọi forwarding là \"aka switching\"), nên không phải chức năng đặc trưng nhất của tầng mạng như việc chọn đường. \"Error control and flow control\" là việc của tầng liên kết dữ liệu và tầng giao vận. \"Encapsulating data\" thì tầng nào cũng làm nên không phải chức năng riêng."
 },
 "59": {
  "p": "The function of the Data Link layer is:",
  "e": "Tầng liên kết dữ liệu (Data Link layer) đóng gói datagram của tầng mạng thành khung (frame), thêm header/trailer (địa chỉ MAC, mã phát hiện lỗi) để truyền qua một liên kết giữa hai nút kề nhau. “Encapsulating data” quá chung chung vì tầng nào cũng đóng gói. “End-to-end transport of information between hosts” là chức năng của tầng giao vận (Transport)."
 },
 "60": {
  "p": "The function of the Physical layer is:",
  "e": "Tầng vật lý (Physical layer) chỉ lo truyền và nhận từng bit dưới dạng tín hiệu (điện, quang, sóng vô tuyến) trên môi trường truyền dẫn. “Framing” và “Error control and flow control” thuộc tầng liên kết dữ liệu (kiểm soát luồng còn có ở tầng giao vận). “Fragmenting and encapsulating data” là việc của các tầng cao hơn, ví dụ tầng mạng phân mảnh datagram."
 },
 "61": {
  "p": "When a home computer connects to an ISP ",
  "e": "Tín hiệu điện (hoặc tín hiệu analog do modem điều chế) chạy trên đường dây điện thoại là biểu diễn vật lý của các bit, nên thuộc tầng vật lý (Physical). Tầng liên kết dữ liệu xử lý frame, tầng mạng xử lý datagram/địa chỉ IP, tầng giao vận xử lý segment giữa các tiến trình. Không tầng nào trong số đó làm việc trực tiếp với tín hiệu trên dây."
 },
 "62": {
  "p": "In the OSI model, the JPG image format b",
  "e": "Tầng trình diễn (Presentation) trong mô hình OSI lo biểu diễn dữ liệu: định dạng, mã hóa ký tự, nén và mã hóa bảo mật. Các định dạng như JPG, GIF, MPEG, ASCII vì vậy được xếp vào tầng này. Tầng ứng dụng (Application) là nơi chứa các giao thức như HTTP, FTP. Tầng phiên (Session) quản lý phiên hội thoại. Tầng mạng (Network) lo định tuyến gói tin."
 },
 "63": {
  "p": "How many layers does the OSI model have?",
  "e": "Mô hình OSI có 7 tầng: Physical, Data Link, Network, Transport, Session, Presentation, Application. Con số 5 tầng là mô hình Internet protocol stack trong giáo trình Kurose & Ross. 4 tầng là mô hình TCP/IP kiểu DoD (Network Access, Internet, Transport, Application). 3 tầng không ứng với mô hình phân tầng chuẩn nào."
 },
 "64": {
  "p": "The OSI layers from bottom to top are:",
  "e": "Thứ tự đúng từ dưới lên của OSI: Physical, Data Link, Network, Transport, Session, Presentation, Application. Dãy đặt Transport dưới Network bị đảo thứ tự. Các dãy có “TCP” và “IP” sai vì đó là tên giao thức chứ không phải tên tầng OSI; dãy có TCP, IP còn thiếu tầng Transport và Presentation."
 },
 "65": {
  "p": "Which layer defines the interface betwee",
  "e": "Tầng ứng dụng (Application) là tầng trên cùng, nơi người dùng và chương trình ứng dụng tiếp xúc với môi trường mạng OSI thông qua các dịch vụ như email, truyền file, web. Tầng trình diễn chỉ chuyển đổi định dạng dữ liệu, tầng phiên quản lý phiên hội thoại, tầng giao vận truyền dữ liệu giữa các tiến trình. Các tầng này đều không giao tiếp trực tiếp với người dùng."
 },
 "66": {
  "p": "Which layer establishes, maintains and t",
  "e": "Tầng phiên (Session layer) thiết lập, duy trì và kết thúc phiên hội thoại (dialog) giữa hai thực thể, đồng thời hỗ trợ đồng bộ hóa (checkpoint) và khôi phục phiên. Tầng mạng lo định tuyến, tầng liên kết dữ liệu lo truyền frame giữa hai nút kề nhau, tầng vật lý truyền bit. Không tầng nào trong số đó quản lý phiên hội thoại."
 },
 "67": {
  "p": "Which layer delivers messages between pr",
  "e": "Tầng giao vận (Transport) cung cấp truyền thông logic giữa các tiến trình (process-to-process) chạy trên các host khác nhau, dùng số hiệu cổng (port) để phân kênh, ví dụ TCP và UDP. Tầng mạng chỉ chuyển gói từ host đến host (host-to-host). Tầng liên kết dữ liệu truyền frame giữa hai nút kề nhau. Tầng phiên quản lý hội thoại chứ không chuyển phát dữ liệu đến tiến trình."
 },
 "68": {
  "p": "Dialog control is a function of which la",
  "e": "Điều khiển hội thoại (dialog control) là chức năng của tầng phiên (Session): nó quyết định bên nào được truyền, theo kiểu half-duplex hay full-duplex, và quản lý việc mở/đóng phiên. Tầng vật lý truyền bit, tầng mạng định tuyến, tầng trình diễn chuyển đổi định dạng, nén và mã hóa dữ liệu. Các tầng này không điều khiển hội thoại."
 },
 "69": {
  "p": "In the OSI model, which layer performs r",
  "e": "Tầng mạng (Network) thực hiện hai chức năng chính. Định tuyến (routing) xác định đường đi từ nguồn đến đích. Chuyển tiếp (forwarding) đưa gói từ cổng vào sang cổng ra phù hợp của router theo bảng chuyển tiếp. Tầng giao vận lo truyền giữa tiến trình, tầng phiên quản lý hội thoại, tầng liên kết dữ liệu chỉ chuyển frame giữa hai nút kề nhau."
 },
 "70": {
  "p": "In the OSI model, what is the relationsh",
  "e": "Trong kiến trúc phân tầng, mỗi tầng N cung cấp dịch vụ cho tầng ngay trên nó (N+1) và dùng dịch vụ của tầng ngay dưới (N−1). Ý nói tầng N dùng dịch vụ của tầng N+1 đã đảo ngược quan hệ. Ý nói tầng N+1 thêm header vào thông tin nhận từ tầng N cũng sai: khi gửi, chính tầng N nhận dữ liệu từ N+1 rồi thêm header của nó. Hai tầng kề nhau có quan hệ phụ thuộc trực tiếp nên không thể nói chúng không ảnh hưởng nhau."
 },
 "71": {
  "p": "In the Internet (TCP/IP) model, the Unic",
  "e": "Mô hình Internet (TCP/IP) không có tầng trình diễn và tầng phiên riêng; các chức năng đó, như mã hóa ký tự, được gộp vào tầng ứng dụng (Application). Unicode là chuẩn biểu diễn ký tự mà ứng dụng tự xử lý, vì vậy thuộc tầng ứng dụng. Tầng giao vận, tầng mạng và tầng liên kết dữ liệu chỉ chuyển byte, không quan tâm byte biểu diễn ký tự gì."
 },
 "72": {
  "p": "The data unit at the Presentation layer ",
  "e": "Ba tầng trên của OSI (Application, Presentation, Session) đều gọi đơn vị dữ liệu là Data (dữ liệu/thông điệp). Frame là đơn vị của tầng liên kết dữ liệu, Packet là đơn vị của tầng mạng. “Byte” chỉ là đơn vị đo kích thước, không phải tên PDU của tầng nào."
 },
 "73": {
  "p": "Which OSI layer is responsible for data ",
  "e": "Trong OSI, mã hóa (encryption) và giải mã dữ liệu, cùng với nén và chuyển đổi định dạng, là chức năng của tầng trình diễn (Presentation). Tầng ứng dụng cung cấp dịch vụ mạng cho người dùng, tầng phiên quản lý hội thoại, tầng giao vận lo truyền tin giữa tiến trình. Theo phân chia chức năng chuẩn của OSI, các tầng này không phụ trách mã hóa."
 },
 "74": {
  "p": "Which OSI layer deals with electrical si",
  "e": "Tầng vật lý (Physical) định nghĩa đặc tính điện, cơ, quang của môi trường truyền: mức điện áp, dạng tín hiệu, đầu nối, tốc độ bit. Tầng liên kết dữ liệu làm việc với frame, tầng mạng với gói/địa chỉ IP, tầng giao vận với segment. Các tầng này đều ở mức logic, không trực tiếp xử lý tín hiệu điện."
 },
 "75": {
  "p": "How many layers does the TCP/IP model ha",
  "e": "Mô hình TCP/IP kinh điển (DoD) có 4 tầng: Network Access (Link), Internet, Transport, Application. 7 tầng là OSI. 6 và 3 tầng không ứng với mô hình chuẩn nào. Giáo trình Kurose & Ross dùng mô hình 5 tầng vì tách Network Access thành Link và Physical, nhưng mô hình TCP/IP gốc có 4 tầng."
 },
 "76": {
  "p": "The TCP/IP layers from bottom to top are",
  "e": "Thứ tự từ dưới lên của TCP/IP là Network Access, Internet, Transport, Application. Tầng Internet (IP) phải nằm dưới Transport (TCP/UDP), vì TCP/UDP chạy trên IP, nên dãy đặt Transport dưới Internet là sai. Dãy bắt đầu bằng Application là thứ tự từ trên xuống, lại còn đảo Internet và Transport. Dãy bắt đầu bằng Internet thì đặt sai vị trí Network Access."
 },
 "77": {
  "p": "The data unit at the Data Link layer is:",
  "e": "Đơn vị dữ liệu (PDU) của tầng liên kết dữ liệu là frame (khung): datagram của tầng mạng được bọc thêm header/trailer chứa địa chỉ MAC và mã phát hiện lỗi. Packet/datagram là đơn vị của tầng mạng. Data là cách gọi dữ liệu ở các tầng trên. Byte chỉ là đơn vị đo kích thước."
 },
 "78": {
  "p": "The data unit at the Internet (network) ",
  "e": "Ở tầng Internet (tầng mạng) của mô hình TCP/IP, đơn vị dữ liệu là datagram (gói IP), gồm IP header và segment của tầng giao vận. Frame là đơn vị của tầng liên kết dữ liệu. Data dùng cho tầng ứng dụng. Byte chỉ là đơn vị đo kích thước, không phải tên PDU."
 },
 "79": {
  "p": "The function of the Application layer is",
  "e": "Tầng ứng dụng (Application) cung cấp phương tiện để người dùng và chương trình truy cập dịch vụ mạng, ví dụ trình duyệt dùng HTTP hay email dùng SMTP. “Framing” là chức năng tầng liên kết dữ liệu. “End-to-end transport of information between hosts” là chức năng tầng giao vận. “Encapsulating data” là việc mọi tầng đều làm, không đặc trưng cho tầng ứng dụng."
 },
 "80": {
  "p": "An analog, standard voice-grade line use",
  "e": "Đường dây thoại analog chuẩn (voice-grade) của mạng điện thoại công cộng, dùng để gọi điện và kết nối bằng cách quay số qua modem, gọi là dial-up. “Leased (dedicated) line” là kênh thuê riêng, luôn kết nối cố định chứ không quay số. “Direct digital line” là đường số, không phải analog. “Any-to-any” không phải tên một loại đường truyền."
 },
 "81": {
  "p": "Through which access networks can end sy",
  "e": "Theo giáo trình, end system kết nối Internet qua ba nhóm mạng truy cập: mạng truy cập gia đình (residential), mạng tổ chức như trường học, công ty (institutional), và mạng truy cập di động (mobile). Ý có thêm “cable network systems” sai vì mạng cáp (cable) chỉ là một kiểu mạng truy cập gia đình, không phải nhóm riêng. Ý chỉ có residential và institutional, hoặc chỉ có mobile, thì đều thiếu."
 },
 "82": {
  "p": "If the arrival rate to a link exceeds it",
  "e": "Khi tốc độ gói đến lớn hơn tốc độ truyền của link trong một khoảng thời gian, gói phải xếp hàng trong bộ đệm (buffer) của router để chờ được truyền, gây ra queueing delay. Nếu bộ đệm đầy, gói đến sau bị loại bỏ (packet loss). Gói vẫn đi tiếp được chứ không bị hủy ngay khi tới link, cũng không di chuyển bình thường. Router không tự chuyển gói sang link khác chỉ vì link đang bận."
 },
 "83": {
  "p": "Transmission delay depends on:",
  "e": "Độ trễ truyền (transmission delay) d_trans = L/R, với L là chiều dài gói (bit) và R là băng thông link (bps), tức thời gian đẩy toàn bộ bit của gói ra đường truyền. Mức nghẽn của router quyết định độ trễ hàng đợi. Kiểm tra lỗi bit và chọn link ra là độ trễ xử lý. Chiều dài đường truyền vật lý quyết định độ trễ lan truyền (d_prop = d/s)."
 },
 "84": {
  "p": "Nodal processing delay depends on:",
  "e": "Độ trễ xử lý tại nút (nodal processing delay, d_proc) là thời gian router kiểm tra lỗi bit và xác định link đầu ra cho gói, thường rất nhỏ (cỡ micro giây). Mức nghẽn router ứng với độ trễ hàng đợi. Chiều dài đường truyền ứng với độ trễ lan truyền. Chiều dài gói và băng thông ứng với độ trễ truyền."
 },
 "85": {
  "p": "A packet of length L = 18 Mb is sent ove",
  "e": "Với store-and-forward, switch phải nhận đủ cả gói rồi mới truyền tiếp, nên mỗi link tốn trọn một lần L/R (bỏ qua trễ lan truyền, xử lý, hàng đợi):\nL/R = 18 Mb / 1.5 Mbps = 12 s\nTrễ đầu-cuối = 2 × L/R = 2 × 12 = 24 s\nKết quả 12 s chỉ là trễ truyền trên một link. 6 s và 1.8 s là tính sai."
 },
 "86": {
  "p": "The overall structure of the Internet is",
  "e": "Internet là “mạng của các mạng” (network of networks): các access ISP nối lên regional ISP, regional ISP nối lên các tier-1 ISP (global ISP), kèm IXP và mạng của content provider như Google. Cấu trúc này có phân cấp. Ý nói các ISP chỉ ngang hàng (peer) với nhau bỏ qua tính phân cấp, dù peering có tồn tại giữa các ISP cùng cấp. Internet không do một tổ chức trung tâm phân cấp, cũng không do vài công ty toàn cầu sở hữu và phân bổ tài nguyên."
 },
 "87": {
  "p": "Packet forwarding in the network is done",
  "e": "Theo giáo trình, packet switch có nhiệm vụ chuyển tiếp (forward) gói, gồm router (tầng mạng) và link-layer switch (tầng liên kết). Vì vậy chỉ nêu router hoặc chỉ nêu switch là thiếu. Server là end system ở rìa mạng (network edge), chạy ứng dụng chứ không chuyển tiếp gói trong lõi mạng."
 },
 "88": {
  "p": "Wireless links use:",
  "e": "Liên kết không dây (wireless link) truyền tín hiệu qua sóng vô tuyến, gồm radio mặt đất (WiFi, 4G/5G) và vệ tinh, cùng với thiết bị thu phát tương ứng. Các ý có cáp quang, cáp đồng (fiber, copper) hoặc “wired links” là liên kết có dây, không phải không dây."
 },
 "89": {
  "p": "Communication links in a network include",
  "e": "Theo giáo trình, communication links gồm liên kết có dây (fiber, copper) và liên kết không dây (radio, satellite). Ý chỉ có dây hoặc chỉ không dây đều thiếu. Ý thêm “network devices (routers and switches)” sai vì router và switch là packet switch, tức các nút chuyển tiếp gói, chứ không phải liên kết truyền thông."
 },
 "90": {
  "p": "The layers of the TCP/IP (Internet proto",
  "e": "Internet protocol stack 5 tầng trong giáo trình Kurose & Ross, từ thấp lên cao: Physical, Data link (Link), Network, Transport, Application. Dãy bắt đầu bằng Application là thứ tự từ cao xuống. Các dãy còn lại đặt Network ở đáy hoặc ở đỉnh, hay đặt Transport dưới Network, đều sai."
 },
 "91": {
  "p": "A packet of length L = 18 Mb is sent ove",
  "e": "Độ trễ truyền (transmission delay) là thời gian đẩy toàn bộ gói ra một link:\nd_trans = L/R = 18 Mb / 1.5 Mbps = 12 s\nĐề hỏi trễ truyền nên lấy giá trị cho một link là 12 s. Tổng trễ đầu-cuối qua 2 link theo store-and-forward mới là 2 × 12 = 24 s. 1.5 s, 6 s và 18 s là tính sai."
 },
 "92": {
  "p": "Choose the function of the Presentation ",
  "e": "Tầng trình diễn (Presentation) lo biểu diễn dữ liệu: chuyển đổi định dạng, mã hóa (encryption) và nén (compression) dữ liệu. “Providing network services to users” là chức năng tầng ứng dụng. “Addressing” thuộc tầng mạng (địa chỉ IP) và tầng liên kết dữ liệu (địa chỉ MAC). Vì đã có một ý đúng nên ý cho rằng tất cả đều sai cũng sai."
 },
 "93": {
  "p": "Encryption is the process of converting ",
  "e": "Mã hóa (encryption) là biến bản rõ (plaintext) thành bản mã (ciphertext) bằng thuật toán và khóa, để chỉ người có khóa giải mã mới đọc được. “Denial-of-service” là một kiểu tấn công làm gián đoạn dịch vụ. “Repudiation” là chối bỏ hành vi đã thực hiện. “Access-denied” là trạng thái bị từ chối truy cập. Cả ba không phải kết quả của mã hóa."
 },
 "94": {
  "p": "When configuring an ADSL router to conne",
  "e": "Để ADSL router kết nối Internet, cần khai báo cặp VPI/VCI của kênh ATM do nhà cung cấp quy định, địa chỉ IP phía LAN của router, và tài khoản (username/password) PPPoE/PPPoA do ISP cấp. DHCP chỉ là dịch vụ cấp IP cho máy trong LAN, thường bật sẵn và không bắt buộc cho kết nối Internet. Vì vậy theo ngân hàng đề, ý gộp cả DHCP không được chọn, và ý cho rằng không có gì đúng cũng sai."
 },
 "95": {
  "p": "The RSA algorithm is used in:",
  "e": "RSA là thuật toán mã hóa khóa công khai (public-key, bất đối xứng): dùng một cặp khóa, khóa công khai để mã hóa, khóa riêng để giải mã, và ngược lại khi ký số. Mã hóa khóa đối xứng dùng chung một khóa bí mật, ví dụ DES, AES. Vì RSA không phải thuật toán đối xứng nên ý “cả hai” và ý “không có ý nào đúng” đều sai."
 },
 "96": {
  "p": "Which statements about ADSL connection m",
  "e": "ADSL dùng ATM ở tầng liên kết nên có nhiều mô hình đóng gói: PPPoA (PPP over ATM), PPPoE (PPP over Ethernet, chuẩn hóa trong RFC 2516), và IP over ATM (RFC 1483 routed, còn gọi 1483R). Cả ba đều là mô hình kết nối ADSL thực tế, nên ý “tất cả đều đúng” là đáp án."
 },
 "97": {
  "p": "The central network device used to conne",
  "e": "Trong topo hình sao (star), mọi máy tính nối bằng cáp riêng về một thiết bị trung tâm là hub hoặc switch. Router kết nối các mạng khác nhau. Repeater chỉ khuếch đại tín hiệu giữa hai đoạn cáp. NIC là card mạng gắn trong từng máy. Vì vậy chúng không phải thiết bị trung tâm của mạng sao."
 },
 "98": {
  "p": "Protecting information resources on a ne",
  "e": "Theo ngân hàng đề, bảo vệ tài nguyên thông tin trên mạng trở nên cần thiết và cấp bách vì mạng có nhiều người dùng và họ phân tán về mặt vật lý, nên không thể kiểm soát truy cập bằng biện pháp vật lý như với một máy đơn lẻ. Việc máy tính được nối mạng, cần bảo vệ server hay chống nghe lén chỉ là một khía cạnh hoặc hệ quả, không phải nguyên nhân bao quát."
 },
 "99": {
  "p": "ADSL is a digital subscriber line access",
  "e": "ADSL (Asymmetric Digital Subscriber Line) là công nghệ đường dây thuê bao số bất đối xứng: tốc độ downstream (tải xuống) lớn hơn nhiều so với upstream (tải lên), phù hợp với người dùng gia đình tải về nhiều hơn gửi đi. “Symmetric” ứng với SDSL, nơi hai chiều có tốc độ như nhau. “Random” và “Sequential” không mô tả công nghệ DSL nào."
 },
 "100": {
  "p": "Authentication is:",
  "e": "Xác thực (authentication) là việc bên gửi và bên nhận xác nhận danh tính của nhau. Mô tả bên gửi mã hóa, bên nhận giải mã là tính bí mật (confidentiality). Đảm bảo thông điệp không bị sửa đổi là toàn vẹn thông điệp (message integrity). Dịch vụ luôn truy cập được và sẵn sàng là tính khả dụng (availability)."
 },
 "101": {
  "p": "A modem is used to:",
  "e": "Modem (modulator-demodulator) là thiết bị giao tiếp giữa máy tính và mạng (interface with the network): nó điều chế tín hiệu số thành tín hiệu analog để truyền qua đường dây điện thoại hoặc cáp đi xa, rồi giải điều chế ở đầu kia. Vì vậy cả hai ý “giao tiếp với mạng” và “truyền dữ liệu đi xa” đều đúng. Truyền dữ liệu trong LAN dùng NIC và switch, không cần modem."
 },
 "102": {
  "p": "An information security violation means:",
  "e": "Theo ngân hàng đề, vi phạm an toàn thông tin là khi nội dung và luồng thông tin bị thay đổi, tức tính toàn vẹn và bí mật của thông tin bị xâm phạm. Can thiệp vào hoạt động mạng, can thiệp hoạt động người dùng hay từ chối dịch vụ là các hành vi tấn công cụ thể, không phải định nghĩa tổng quát của vi phạm an toàn thông tin."
 },
 "103": {
  "p": "A firewall is a system that controls and",
  "e": "Tường lửa (firewall) đặt giữa mạng nội bộ và Internet, lọc lưu lượng theo chính sách để ngăn truy cập trái phép từ bên ngoài vào hệ thống. Kiểm soát việc sử dụng tài nguyên mạng hay quyền truy cập thông tin là việc của hệ thống phân quyền (access control) trên máy chủ. Chống gián điệp cũng không phải chức năng định nghĩa của firewall."
 },
 "104": {
  "p": "A packet filter (installed on a firewall",
  "e": "Packet filter chỉ xét từng gói dựa trên header (IP, cổng, cờ TCP). Nó có thể chặn mọi segment TCP từ ngoài vào có SYN=1 và ACK=0, nhờ đó chỉ host bên trong được khởi tạo kết nối TCP ra ngoài. Hai ý về FTP sai vì packet filter không kiểm tra nội dung ứng dụng nên không đảm bảo host bên trong không bị tấn công. Ngoài ra, FTP active mode cần server mở kết nối dữ liệu ngược vào client, xung đột với luật lọc trên. Vì vậy ý “tất cả đều đúng” cũng sai."
 },
 "105": {
  "p": "What is the maximum allowed length, in m",
  "e": "Theo chuẩn cáp TIA/EIA-568 cho Ethernet trên cáp xoắn đôi UTP (10BASE-T, 100BASE-TX, 1000BASE-T), chiều dài tối đa của một đoạn cáp là 100 m. Quá 100 m, tín hiệu suy hao và bị nhiễu, gây lỗi. Vì vậy 200, 350 hay 400 m đều vượt giới hạn cho phép."
 },
 "106": {
  "p": "DES (Data Encryption Standard) is used i",
  "e": "DES (Data Encryption Standard) là thuật toán mã hóa khóa đối xứng (symmetric-key): bên gửi và bên nhận dùng chung một khóa bí mật 56 bit để mã hóa và giải mã. Mã hóa khóa công khai dùng cặp khóa công khai/riêng, ví dụ RSA. DES không thuộc loại đó nên ý “cả hai” và ý “không có ý nào đúng” đều sai."
 },
 "107": {
  "p": "Which tool displays per-layer packet ana",
  "e": "Kết quả hiển thị phân tích gói theo từng tầng (Frame, Ethernet II, Internet Protocol, User Datagram Protocol, NetBIOS) là giao diện bắt và giải mã gói của Wireshark. Ping chỉ kiểm tra kết nối bằng ICMP echo. Tracert liệt kê các router trên đường đi. Netstat hiển thị các kết nối và cổng đang mở trên máy. Không công cụ nào trong ba công cụ này giải mã gói theo tầng."
 },
 "108": {
  "p": "Wireshark is a tool used to:",
  "e": "Wireshark là công cụ bắt và phân tích gói tin (packet sniffer/analyzer), giải mã từng trường theo từng tầng giao thức để chẩn đoán sự cố mạng cụ thể. Xem trạng thái cấu hình mạng là việc của ipconfig/ifconfig. Tìm đường đi của gói là việc của tracert/traceroute. Truy cập từ xa dùng Telnet, SSH, Remote Desktop."
 },
 "109": {
  "p": "Message integrity means:",
  "e": "Toàn vẹn thông điệp (message integrity) nghĩa là bên gửi và bên nhận muốn đảm bảo thông điệp không bị thay đổi trên đường truyền, dù vô tình hay cố ý. Mô tả bên gửi mã hóa, bên nhận giải mã là tính bí mật (confidentiality). Xác nhận danh tính lẫn nhau là xác thực (authentication). Dịch vụ luôn truy cập được là tính khả dụng (availability)."
 },
 "110": {
  "p": "In the OSI model, opening and closing co",
  "e": "Mở và đóng hội thoại (dialog) giữa các máy là nhiệm vụ của tầng phiên (Session) trong OSI. Tầng này thiết lập, duy trì, đồng bộ và kết thúc phiên. Tầng giao vận lo truyền dữ liệu tin cậy giữa các tiến trình, tầng liên kết dữ liệu truyền frame giữa hai nút kề nhau, tầng vật lý truyền bit. Các tầng này không quản lý hội thoại."
 },
 "111": {
  "p": "If you forget the ADSL router's password",
  "e": "Khi quên mật khẩu, nhấn giữ nút Reset khi router đang bật trong một khoảng thời gian (thường khoảng 10 giây, tùy hãng) sẽ đưa router về cấu hình mặc định của nhà sản xuất, gồm cả tài khoản/mật khẩu mặc định. Sách hướng dẫn chỉ cho biết mật khẩu mặc định, không giúp gì nếu mật khẩu đã bị đổi. Dò mật khẩu bằng phần mềm không phải cách khôi phục. Mật khẩu mặc định luôn khôi phục được bằng reset."
 },
 "112": {
  "p": "Network security means protecting and en",
  "e": "An ninh mạng (network security) là bảo vệ và đảm bảo an toàn cho tài nguyên mạng nói chung, gồm phần cứng, phần mềm, dữ liệu và dịch vụ. Các ý chỉ nêu phần mềm, phần cứng hay kho dữ liệu chỉ là một bộ phận của tài nguyên mạng nên chưa đầy đủ."
 },
 "113": {
  "p": "A packet of length L = 7.5 Mb must cross",
  "e": "Với store-and-forward, router phải nhận trọn gói rồi mới truyền sang link thứ hai (bỏ qua trễ lan truyền, xử lý, hàng đợi):\nL/R = 7.5 Mb / 1.5 Mbps = 5 s mỗi link\nTrễ đầu-cuối = 2 × L/R = 2 × 5 = 10 s\nKết quả 5 s chỉ là trễ truyền trên một link. 7.5 s và 1.5 s là nhầm lẫn với các con số L và R trong đề."
 },
 "114": {
  "p": "FTP stands for:",
  "e": "FTP là viết tắt của File Transfer Protocol, giao thức truyền tệp giữa client và server qua TCP (kết nối điều khiển ở cổng 21). Các tên “Folder Transfer Protocol”, “Protocol Transfer Program”, “Protocol Transfer Folder” là tên bịa, không phải giao thức chuẩn nào."
 },
 "115": {
  "p": "HTTP stands for:",
  "e": "HTTP là HyperText Transfer Protocol, giao thức truyền siêu văn bản của Web, hoạt động theo mô hình client-server trên TCP. Các biến thể “Transmission”, “Transit”, “Treat” đều sai tên; chữ T thứ hai trong HTTP là Transfer."
 },
 "116": {
  "p": "POP3 uses port number:",
  "e": "POP3 (Post Office Protocol version 3) là giao thức truy cập thư, server lắng nghe ở TCP port 110. Port 53 là DNS, 23 là Telnet, 25 là SMTP (gửi thư giữa các mail server), nên đều không phải POP3."
 },
 "117": {
  "p": "What is the main function of DNS?",
  "e": "DNS (Domain Name System) dịch tên miền/hostname sang địa chỉ IP và ngược lại, ví dụ www.ptit.edu.vn thành một địa chỉ IP. Phân giải tên NetBIOS là việc của WINS/NetBIOS name service, còn phân giải địa chỉ MAC từ IP là việc của ARP, nên các phương án đó sai."
 },
 "118": {
  "p": "The drawback of building DNS as a centra",
  "e": "Giáo trình nêu lý do không tập trung hóa DNS: một điểm lỗi duy nhất (server trung tâm hỏng thì cả hệ thống ngừng), lưu lượng truy vấn khổng lồ dồn về một chỗ, cơ sở dữ liệu ở xa đa số người dùng và chi phí bảo trì rất lớn. Tóm lại là không mở rộng được (doesn't scale). Cả ba nhược điểm nêu ra đều đúng nên chọn “All of the above”."
 },
 "119": {
  "p": "The port number of the mail transfer pro",
  "e": "SMTP (Simple Mail Transfer Protocol) dùng TCP port 25 để mail client gửi thư lên server và để các mail server chuyển thư cho nhau. Port 23 là Telnet, 21 là kết nối điều khiển FTP, 110 là POP3."
 },
 "120": {
  "p": "DNS uses port number:",
  "e": "DNS dùng port 53, chủ yếu trên UDP cho truy vấn thông thường (TCP port 53 dùng cho bản tin lớn hoặc zone transfer). Port 21 là FTP, 25 là SMTP, 110 là POP3."
 },
 "121": {
  "p": "Which protocol–port pair is WRONG?",
  "e": "Cặp sai là “FTP: UDP port 22”: FTP chạy trên TCP, dùng port 21 cho kết nối điều khiển và port 20 cho dữ liệu (chế độ active); port 22 là của SSH. Các cặp còn lại đều đúng: SMTP dùng TCP 25, HTTP dùng TCP 80, DNS dùng UDP 53."
 },
 "122": {
  "p": "Which protocol runs over UDP?",
  "e": "DNS chạy trên UDP (port 53) vì truy vấn ngắn, cần nhanh, không cần thiết lập kết nối. ARP không dùng UDP hay IP mà được đóng gói trực tiếp trong frame tầng liên kết; Telnet chạy trên TCP port 23. Vì vậy “All of the above” cũng sai."
 },
 "123": {
  "p": "Which statement is correct about HTML (H",
  "e": "HTML (HyperText Markup Language) là ngôn ngữ đánh dấu dùng để soạn trang Web: mô tả cấu trúc, định dạng và các liên kết. Nó không phải thủ tục của WWW (đó là việc của giao thức HTTP), không đơn thuần là phương pháp liên kết các tệp văn bản và cũng không phải giao diện Web (trình duyệt mới là phần hiển thị)."
 },
 "124": {
  "p": "What is the server that provides e-mail ",
  "e": "Máy chủ cung cấp dịch vụ thư điện tử là mail server: nó giữ hộp thư (mailbox) của người dùng, hàng đợi thư đi và trao đổi thư với mail server khác bằng SMTP. Web server phục vụ trang Web qua HTTP, FTP server phục vụ truyền tệp, proxy là máy trung gian chuyển tiếp/cache yêu cầu, nên đều không đúng."
 },
 "125": {
  "p": "Which statement is correct about the dat",
  "e": "Theo Kurose & Ross, đơn vị dữ liệu của tầng ứng dụng là message (thông điệp). Segment là đơn vị của tầng giao vận (với UDP đôi khi gọi là datagram), datagram/packet là của tầng mạng, frame là của tầng liên kết dữ liệu."
 },
 "126": {
  "p": "HTTP (Hypertext Transfer Protocol) is:",
  "e": "HTTP là giao thức tầng ứng dụng của Web: trình duyệt và Web server trao đổi request/response để lấy các đối tượng (trang HTML, ảnh…) được tham chiếu qua liên kết. HTTP không thuộc tầng giao vận (nó chạy trên TCP), không phải một phần của tên miền và cũng không phải giao diện Web."
 },
 "127": {
  "p": "Application protocols operate at the:",
  "e": "Các giao thức ứng dụng như HTTP, SMTP, DNS, FTP hoạt động ở tầng ứng dụng (application layer), tầng trên cùng của chồng giao thức Internet. Tầng trình diễn (presentation) và phiên (session) chỉ có trong mô hình OSI, còn tầng liên kết dữ liệu lo việc truyền frame giữa hai nút kề nhau."
 },
 "128": {
  "p": "What does HTTP do?",
  "e": "HTTP định nghĩa cách client gửi request và server trả response, tức là cơ chế lấy dữ liệu (đối tượng Web) từ server về client. Việc hiển thị trang và cho người dùng tương tác là của trình duyệt; nút bấm, thanh trượt là phần tử giao diện HTML/JavaScript. HTTP cũng không lấy dữ liệu thông qua FTP."
 },
 "129": {
  "p": "On the Internet, e-mail is sent from the",
  "e": "Để gửi thư, máy gửi (mail client hoặc mail server) mở kết nối TCP tới port 25 của mail server đích, nơi tiến trình SMTP lắng nghe. Port 80 là HTTP, 110 là POP3 (lấy thư về chứ không gửi), còn 404 là mã trạng thái HTTP “Not Found”, không phải port của dịch vụ thư."
 },
 "130": {
  "p": "Given the DNS record (cnn.com, r1.infor.",
  "e": "Với bản ghi type=CNAME, name là tên bí danh (alias) còn value là tên chuẩn (canonical name, tên thật). Vậy cnn.com là alias của r1.infor.cnn.com. Phát biểu ngược lại đảo vai trò name/value nên sai, và vì vậy “cả hai” hay “không cái nào” cũng sai."
 },
 "131": {
  "p": "The protocol used by two parties to tran",
  "e": "FTP (File Transfer Protocol) là giao thức chuyên dùng để truyền tệp giữa hai máy (upload/download). HTTP dùng để lấy các đối tượng Web, SMTP dùng để chuyển thư điện tử, SNMP dùng để quản lý thiết bị mạng."
 },
 "132": {
  "p": "Given the DNS record (alpha.com, 123.4.5",
  "e": "Với bản ghi type=NS, name là một domain (ví dụ alpha.com), còn value là tên của authoritative name server cho domain đó. Vậy alpha.com ở đây là domain, không phải hostname. Nói 123.4.5.7 là IP của host alpha.com là cách hiểu bản ghi type=A; bản ghi này không liên quan đến google.com hay mail server (đó là type=MX)."
 },
 "133": {
  "p": "All FPT subscribers who visit google.com",
  "e": "Chỉ thuê bao FPT bị chuyển hướng, thuê bao ISP khác vào google.com vẫn bình thường. Điều này cho thấy lỗi nằm ở DNS server của FPT (cấu hình sai hoặc bị đầu độc cache, DNS poisoning) trả về sai địa chỉ IP. Nếu website Google lỗi thì mọi ISP đều bị; virus không thể đồng loạt ảnh hưởng mọi máy của riêng một ISP; router biên lỗi thường làm mất kết nối chứ không chuyển hướng sang trang khác."
 },
 "134": {
  "p": "What are Web clients usually called?",
  "e": "Client của Web được gọi chung là trình duyệt (browser): chương trình gửi HTTP request và hiển thị đối tượng Web. Netscape Navigator và Mosaic chỉ là tên vài trình duyệt cụ thể chứ không phải tên gọi chung; “HTML interpreter” không phải thuật ngữ dùng cho Web client."
 },
 "135": {
  "p": "Web server software usually runs on:",
  "e": "Web server mặc định lắng nghe ở TCP port 80 (HTTP). Port 25 là SMTP; 404 là mã trạng thái HTTP “Not Found”, không phải port; port 125 không gắn với dịch vụ Web."
 },
 "136": {
  "p": "To design Web pages (fonts, colors, grap",
  "e": "Định dạng chuẩn để mô tả trang Web (phông chữ, màu, hình ảnh, liên kết) là HTML (HyperText Markup Language). HTTP là giao thức truyền trang chứ không phải định dạng trang; Mosaic và Netscape là các trình duyệt."
 },
 "137": {
  "p": "Which statement about HTTP is correct?",
  "e": "Ở HTTP/1.x, phiên bản giao thức xuất hiện trong mọi bản tin: cuối request line (GET /index.html HTTP/1.1) và đầu status line của response. Các header lines đều là văn bản ASCII mà người đọc được. Tuy nhiên phần body có thể là dữ liệu nhị phân (ảnh, video), nên “All data is sent as text” sai. Vì vậy chọn phương án gộp hai ý đúng: version trong mọi bản tin và header dạng ASCII."
 },
 "138": {
  "p": "Which HTTP response message is correct?",
  "e": "200 OK là mã đúng: request thành công, đối tượng nằm trong response. Các cặp còn lại ghép sai: “Moved Permanently” là 301 (201 là Created), “Not Modified” là 304 (404 là Not Found), “Not Implemented” là 501, và không có mã trạng thái 20 vì mã HTTP có 3 chữ số."
 },
 "139": {
  "p": "Which operations does POP3 support?",
  "e": "POP3 có pha authorization (client gửi user/pass), sau đó là pha transaction, trong đó client lấy thư (retr) và đánh dấu xóa thư (dele), rồi pha update khi quit. Như vậy POP3 hỗ trợ cả xác thực, lấy thư và xóa thư, nên chọn “All of the above”."
 },
 "140": {
  "p": "Which protocol belongs to the Applicatio",
  "e": "HTTP là giao thức tầng ứng dụng tiêu biểu trong giáo trình. IP thuộc tầng mạng, TCP thuộc tầng giao vận. Theo ngân hàng đề, chỉ HTTP được chọn; lưu ý rằng NFS (Network File System) thực ra cũng là giao thức tầng ứng dụng (chạy trên RPC), nhưng không được trình bày trong chương này."
 },
 "141": {
  "p": "Which application is client-server?",
  "e": "WWW là ứng dụng client-server điển hình: trình duyệt (client) gửi HTTP request tới Web server luôn hoạt động để lấy trang. MS Word, Excel, Photoshop là ứng dụng chạy độc lập trên máy cá nhân, không cần giao tiếp với server theo mô hình client-server."
 },
 "142": {
  "p": "Status code 404 in a Web server's respon",
  "e": "Mã 404 Not Found nghĩa là server không tìm thấy đối tượng được yêu cầu (sai URL hoặc tài liệu không tồn tại). Trường hợp server không hiểu request hoặc request không hợp lệ là mã 400 Bad Request, nên các phương án đó sai."
 },
 "143": {
  "p": "The protocol used to transfer mail betwe",
  "e": "SMTP là giao thức “push” dùng để chuyển thư giữa các mail server (và từ user agent lên server gửi). POP là giao thức truy cập để lấy thư từ server về máy người nhận, không chuyển thư giữa server với nhau. HTTP dùng cho Web/webmail, FTP dùng để truyền tệp."
 },
 "144": {
  "p": "Which application uses the client-server",
  "e": "E-mail và Web là ứng dụng client-server: mail server và Web server luôn hoạt động, có IP cố định, phục vụ nhiều client. BitTorrent, KaZaA là ứng dụng chia sẻ tệp P2P; Skype (trong giáo trình) cũng là ví dụ P2P vì cuộc gọi đi trực tiếp giữa các peer."
 },
 "145": {
  "p": "Which application uses the P2P model?",
  "e": "Skype là ví dụ ứng dụng P2P trong giáo trình: thoại/video truyền trực tiếp giữa các peer (dùng server chỉ để đăng nhập, tìm địa chỉ). Telnet, E-mail và Web đều theo mô hình client-server với server luôn hoạt động."
 },
 "146": {
  "p": "Applications that use TCP:",
  "e": "Web (HTTP), truyền tệp (FTP) và e-mail (SMTP) cần truyền tin cậy, không mất dữ liệu nên đều chạy trên TCP. Các nhóm khác lẫn ứng dụng thường dùng UDP: DNS (UDP 53), điện thoại Internet và hội nghị truyền hình (ưu tiên độ trễ thấp, chịu được mất gói)."
 },
 "147": {
  "p": "Applications that use UDP:",
  "e": "Hội nghị truyền hình, điện thoại Internet và streaming media là ứng dụng thời gian thực, chịu được mất một ít dữ liệu nhưng nhạy với độ trễ, nên thường dùng UDP. (Ngày nay streaming qua HTTP/DASH lại dùng TCP, nhưng đề theo cách phân loại truyền thống.) Các nhóm còn lại đều chứa ứng dụng dùng TCP như Web, FTP, e-mail, Telnet."
 },
 "148": {
  "p": "A process identifier consists of:",
  "e": "Theo giáo trình, định danh (identifier) của một tiến trình gồm địa chỉ IP của host và số port gắn với tiến trình đó trên host. Chỉ IP thì không phân biệt được nhiều tiến trình trên cùng máy. Cặp IP nguồn/đích hay bộ bốn (IP, port nguồn và đích) là thông tin định danh một kết nối/socket TCP, không phải một tiến trình."
 },
 "149": {
  "p": "Which is a URL?",
  "e": "Theo giáo trình, URL gồm tên host cộng với đường dẫn tới đối tượng, ví dụ www.someschool.edu/someDept/pic.gif. Chỉ có tên host (www.someschool.edu) hoặc địa chỉ IP thì thiếu đường dẫn; chỉ có đường dẫn “.../someDept/pic.gif” thì thiếu host nên không phải URL đầy đủ."
 },
 "150": {
  "p": "RTT (Round Trip Time) is:",
  "e": "RTT (Round Trip Time) là thời gian để một gói nhỏ đi từ client tới server rồi quay về client. Một chiều thì chỉ là nửa RTT. Thiết lập kết nối TCP tốn khoảng 1 RTT nhưng đó là một ứng dụng của RTT chứ không phải định nghĩa; thời gian truyền tệp là đại lượng khác."
 },
 "151": {
  "p": "The DNS distributed database stores reso",
  "e": "Theo giáo trình, mỗi resource record của DNS có dạng (name, value, type, ttl): ý nghĩa của name và value phụ thuộc type (A, NS, CNAME, MX), ttl là thời gian sống của bản ghi trong cache. Các thứ tự khác không đúng định dạng giáo trình nêu."
 },
 "152": {
  "p": "Which protocols are used to retrieve mai",
  "e": "Giao thức truy cập thư (mail access protocol) dùng để lấy thư từ server về gồm POP3, IMAP và HTTP (webmail như Gmail). SMTP dùng để gửi/chuyển thư tới server của người nhận (push), không dùng để lấy thư, nên mọi nhóm có SMTP đều sai."
 },
 "153": {
  "p": "A DNS resource record starts with (rice.",
  "e": "Bản ghi type=A có name là hostname và value là địa chỉ IP của host đó, vậy rice.com là hostname có IP 126.6.8.16. Ý “alias” là cách hiểu bản ghi CNAME; ý “IP của authoritative server” ứng với bản ghi NS (và NS lại chứa tên server chứ không phải IP)."
 },
 "154": {
  "p": "In the client-server application archite",
  "e": "Trong kiến trúc client-server, server là host luôn hoạt động (always-on) với địa chỉ IP cố định; client giao tiếp với server, có thể kết nối không liên tục và có IP động, và không giao tiếp trực tiếp với nhau. Ý server “không luôn hoạt động” sai, ý client có thể liên lạc trực tiếp với client khác là đặc điểm của P2P."
 },
 "155": {
  "p": "The general format of an HTTP request me",
  "e": "Bản tin HTTP request gồm request line (method, URL, version), tiếp theo là các header lines, một dòng trống, rồi đến entity body (có thể rỗng, ví dụ với GET). Không có thành phần “command code” riêng (method chính là lệnh); thiếu header lines hoặc thiếu request line đều không đúng cấu trúc."
 },
 "156": {
  "p": "In the peer-to-peer (P2P) architecture:",
  "e": "Theo giáo trình, trong P2P không có server luôn hoạt động; các peer kết nối không liên tục và có thể đổi IP; mỗi peer vừa yêu cầu dịch vụ từ peer khác vừa cung cấp dịch vụ cho peer khác (self scalability). Các ý cho rằng peer luôn kết nối với IP cố định, hoặc peer chỉ yêu cầu dịch vụ, đều sai."
 },
 "157": {
  "p": "An HTTP client initiates a TCP connectio",
  "e": "HTTP client khởi tạo kết nối TCP tới port 80 của server, nơi Web server lắng nghe. Port 25 là SMTP, 404 là mã trạng thái “Not Found” chứ không phải port, còn 125 không phải port của HTTP."
 },
 "158": {
  "p": "The Web is a client-server application; ",
  "e": "Trình duyệt (client) đảm nhận cả ba việc: gửi HTTP request, nhận HTTP response và hiển thị các đối tượng Web. Chỉ hiển thị, hoặc chỉ gửi/nhận, là chưa đủ. Gửi HTTP response là việc của server, không phải của browser."
 },
 "159": {
  "p": "Which of the following mechanisms is use",
  "e": "Web cache dùng conditional GET: khi lưu đối tượng, cache ghi lại ngày “Last-Modified” do server trả về; lần sau nó gửi request kèm “If-Modified-Since: <date>”. Nếu đối tượng chưa đổi, server trả 304 Not Modified, cache dùng bản đã lưu. Xác thực với mã 401 và phương thức POST không phục vụ caching, nên phương án gộp “xác thực 401 và Last-Modified/If-Modified-Since” cũng sai."
 },
 "160": {
  "p": "The first 3 fields of a DNS record are (",
  "e": "Bản ghi type=A: name là hostname, value là địa chỉ IP của host đó, nên rice.com là hostname và 126.6.8.16 là IP của nó. Ý “domain + IP authoritative server” là cách hiểu bản ghi NS; ý “alias” là cách hiểu bản ghi CNAME."
 },
 "161": {
  "p": "In the command syntax \"telnet ip/host po",
  "e": "Trong lệnh telnet <ip/host> <port>, tham số đầu là thiết bị đích, có thể ghi bằng IP hoặc tên (hostname); port là cổng dịch vụ trên máy đích để kết nối tới (mặc định 23). Telnet không cần chỉ định IP, tên hay port của máy nguồn, nên các phương án gắn tham số với máy nguồn đều sai."
 },
 "162": {
  "p": "The method types of HTTP 1.1:",
  "e": "HTTP/1.1 có các method GET, POST, HEAD, PUT, DELETE (cùng một số khác như OPTIONS, TRACE, CONNECT). URL là trường trong request line chứ không phải method; REQUEST và REPLY cũng không phải method của HTTP."
 },
 "163": {
  "p": "In FTP, after the server receives a file",
  "e": "FTP dùng hai kết nối: kết nối điều khiển tới server port 21 để gửi lệnh, và khi nhận lệnh truyền tệp (RETR, STOR, LIST), server mở kết nối dữ liệu riêng từ port 20 (chế độ active, như giáo trình mô tả). Port 21 chỉ dùng cho điều khiển; 80 và 8080 là port của HTTP."
 },
 "164": {
  "p": "You are using FTP in Command Prompt and ",
  "e": "Trong trình ftp dòng lệnh, ký tự “!” cho phép chạy một lệnh trên máy cục bộ mà không thoát FTP, nên “!md test” tạo thư mục test trên máy của bạn. “mkdir test” là lệnh FTP, tạo thư mục trên server từ xa chứ không phải trên máy cục bộ; “Md Test” gõ trực tiếp không có “!” sẽ được hiểu là lệnh FTP chứ không chạy trên shell cục bộ (md là lệnh của shell Windows). Ký tự “#” không phải cú pháp chạy lệnh cục bộ."
 },
 "165": {
  "p": "Which statement is correct about connect",
  "e": "Truyền dữ liệu hướng kết nối (connection-oriented) phải thiết lập kết nối trước, có cơ chế báo nhận (acknowledgement), đánh số thứ tự, truyền lại khi mất gói nên độ tin cậy cao và chất lượng dịch vụ được đảm bảo tốt hơn. \"Low reliability, low QoS\" mô tả dịch vụ không kết nối. Có báo nhận nhưng không kiểm soát lỗi, kiểm soát luồng là mâu thuẫn; độ tin cậy cao mà không có báo nhận thì bên gửi không biết gói nào bị mất để truyền lại."
 },
 "166": {
  "p": "Which protocols belong to the transport ",
  "e": "Trong mô hình TCP/IP, tầng giao vận (transport layer) có hai giao thức chính là TCP (hướng kết nối, tin cậy) và UDP (không kết nối, không tin cậy), nên phương án gộp cả UDP và TCP là đúng. IP thuộc tầng mạng (network layer), làm nhiệm vụ định tuyến gói giữa các host chứ không phải giao vận giữa các tiến trình."
 },
 "167": {
  "p": "Which protocol provides highly reliable ",
  "e": "TCP cung cấp truyền tin cậy (reliable data transfer): dùng sequence number, ACK, timer và truyền lại để dữ liệu đến đủ, đúng thứ tự, không trùng lặp. UDP là dịch vụ \"best effort\", không báo nhận, không truyền lại. IP ở tầng mạng cũng chỉ là best effort. ARP chỉ phân giải địa chỉ IP sang địa chỉ MAC, không vận chuyển dữ liệu."
 },
 "168": {
  "p": "The Window (receive window) field in the",
  "e": "Trường Receive Window (rwnd) trong TCP header cho biết lượng không gian bộ đệm (buffer) còn trống ở phía nhận, dùng cho kiểm soát luồng (flow control) để bên gửi không gửi vượt quá khả năng chứa của bên nhận. Nó không liên quan đến hệ điều hành hay kích thước màn hình (\"window\" ở đây không phải cửa sổ giao diện)."
 },
 "169": {
  "p": "A TCP segment requesting a connection (S",
  "e": "Segment đầu tiên của bắt tay ba bước (three-way handshake) là SYN: cờ SYN=1 và ACK=0 vì chưa có gì để báo nhận. SYN=1, ACK=1 là SYNACK, tức segment thứ hai do server trả lời. RST=1 dùng để hủy/từ chối kết nối, còn FIN=1 dùng để đóng kết nối, không phải yêu cầu mở kết nối."
 },
 "170": {
  "p": "TCP and UDP operate at which OSI layer?",
  "e": "TCP và UDP là giao thức tầng giao vận (Transport, Layer 4) trong mô hình OSI, cung cấp truyền thông logic giữa các tiến trình trên các host. Tầng Session (5) quản lý phiên, tầng Network (3) là nơi hoạt động của IP và định tuyến, tầng Data Link (2) truyền frame giữa các nút kề nhau (Ethernet, Wi-Fi)."
 },
 "171": {
  "p": "Which flow-control technique uses bandwi",
  "e": "Kiểm soát luồng bằng cửa sổ trượt động (dynamic/sliding window) cho phép bên gửi gửi nhiều segment liên tiếp chưa cần ACK (pipelining), và kích thước cửa sổ được điều chỉnh theo khả năng bên nhận, nên tận dụng băng thông hiệu quả. Cửa sổ tĩnh không thích nghi được với tình trạng bên nhận/mạng; các cơ chế dựa trên tốc độ cố định hoặc bảo đảm tốc độ dễ lãng phí hoặc thiếu băng thông."
 },
 "172": {
  "p": "TCP operates at the same layer as which ",
  "e": "TCP và UDP cùng thuộc tầng giao vận (transport layer). ARP, RARP, IP gắn với tầng mạng/liên kết (IP ở tầng mạng, ARP/RARP phục vụ ánh xạ địa chỉ giữa tầng mạng và tầng liên kết). TELNET và FTP là giao thức tầng ứng dụng chạy trên TCP, không cùng tầng với TCP."
 },
 "173": {
  "p": "TCP and UDP operate at which layer?",
  "e": "TCP và UDP hoạt động ở tầng giao vận (Transport), cung cấp truyền thông logic giữa các tiến trình và dồn kênh/phân kênh bằng số port. Tầng ứng dụng chứa HTTP, FTP, DNS… dùng dịch vụ của TCP/UDP; tầng mạng chứa IP; tầng trình diễn (Presentation) chỉ có trong mô hình OSI, lo mã hóa/định dạng dữ liệu."
 },
 "174": {
  "p": "UDP is used for applications that:",
  "e": "UDP không có báo nhận, không truyền lại, không kiểm soát luồng/tắc nghẽn, nên phù hợp với ứng dụng không đòi hỏi độ tin cậy cao, chịu được mất mát (streaming, VoIP, DNS…). Ứng dụng cần kết nối hoặc cần độ tin cậy cao phải dùng TCP. UDP cũng không cam kết độ trễ thấp (tầng giao vận Internet không có đảm bảo về thời gian), nó chỉ tránh được độ trễ do bắt tay và truyền lại."
 },
 "175": {
  "p": "The host-to-host (transport) layer is im",
  "e": "Tầng host-to-host trong mô hình TCP/IP chính là tầng giao vận, nơi TCP hoạt động (cùng với UDP), cung cấp truyền thông đầu cuối giữa các tiến trình trên hai host. IP và ICMP thuộc tầng mạng (Internet layer); ARP dùng để phân giải địa chỉ IP sang MAC, không phải giao thức giao vận."
 },
 "176": {
  "p": "In a UDP segment, the payload (applicati",
  "e": "UDP header có kích thước cố định 8 byte gồm 4 trường 16 bit: source port, destination port, length, checksum.\nHeader chiếm byte 1 đến byte 8.\nPayload bắt đầu từ byte 8 + 1 = 9 (đánh số từ 1)."
 },
 "177": {
  "p": "Which technique is used to detect errors",
  "e": "Checksum được bên gửi tính trên nội dung segment và đặt vào header; bên nhận tính lại và so sánh, nếu khác nhau tức là có lỗi bit. Sequence number dùng để sắp thứ tự và phát hiện trùng lặp, acknowledgement number để báo đã nhận, còn timer dùng để phát hiện mất gói và kích hoạt truyền lại, không phát hiện lỗi bit."
 },
 "178": {
  "p": "A TCP entity sends a SYNACK segment with",
  "e": "Trong TCP, acknowledgement number là sequence number của byte tiếp theo mà bên gửi ACK đang chờ nhận từ phía kia (ACK tích lũy). ACK = 100 nghĩa là đã nhận đủ đến byte 99 và đang chờ byte có sequence number 100. Các ý nói về byte mà chính thực thể đó sẽ gửi là mô tả sequence number của nó, không phải acknowledgement number."
 },
 "179": {
  "p": "The connectionless transport protocol th",
  "e": "UDP là giao thức giao vận không kết nối (connectionless): không bắt tay, mỗi segment được xử lý độc lập và đóng gói trực tiếp vào IP datagram. TCP là hướng kết nối, cần three-way handshake trước khi truyền dữ liệu. HTTP và FTP là giao thức tầng ứng dụng (chạy trên TCP), không phải giao thức giao vận."
 },
 "180": {
  "p": "TCP can handle:",
  "e": "TCP xây dựng dịch vụ tin cậy trên IP không tin cậy: dùng timer và truyền lại để xử lý gói bị mất, dùng sequence number để phát hiện và loại bỏ gói trùng lặp, và sắp xếp lại các gói đến không đúng thứ tự trước khi giao cho ứng dụng. Vì cả ba tình huống mất gói, trùng gói và sai thứ tự đều được xử lý nên phương án bao gồm tất cả là đúng."
 },
 "181": {
  "p": "The checksum field in a UDP segment is:",
  "e": "UDP header gồm 4 trường, mỗi trường 16 bit (2 byte): source port, destination port, length và checksum, tổng 8 byte. Vì vậy trường checksum dài 16 bit. Checksum của TCP cũng là 16 bit; 32 bit là độ dài của sequence number và acknowledgement number trong TCP."
 },
 "182": {
  "p": "In a TCP segment, the data starts at byt",
  "e": "TCP header có phần cố định 20 byte cộng với trường options có độ dài thay đổi (tối đa đến 60 byte). Trường header length (data offset) cho biết header dài bao nhiêu, nên vị trí bắt đầu dữ liệu không cố định. Khác với UDP có header luôn 8 byte."
 },
 "183": {
  "p": "TCP entity A sends 1500 bytes to B. The ",
  "e": "Sequence number của TCP đánh theo byte, không theo segment.\nSegment 1: sequence number 100, chứa 1000 byte, tức các byte 100 đến 1099.\nSegment 2 bắt đầu ở byte tiếp theo: 100 + 1000 = 1100.\nSegment 2 chở 500 byte còn lại (1100 đến 1599)."
 },
 "184": {
  "p": "In TCP the receiver tells the sender the",
  "e": "Bên nhận TCP quảng bá lượng buffer còn trống của mình trong trường Receive Window (rwnd) để bên gửi giới hạn lượng dữ liệu chưa được ACK, đó là cơ chế kiểm soát luồng. Sequence number đánh số byte dữ liệu gửi đi, acknowledgement number báo byte tiếp theo đang chờ, header length cho biết độ dài header."
 },
 "185": {
  "p": "A TCP entity sends a SYN with Sequence N",
  "e": "SYN tiêu tốn 1 sequence number dù không mang dữ liệu.\nClient gửi SYN với seq = 100.\nServer trả SYNACK: seq = 200 (số thứ tự khởi đầu của server), ACK = 100 + 1 = 101, tức đang chờ byte có seq 101 từ client.\nGiá trị 201 sẽ là ACK của client trong segment thứ ba gửi lại server."
 },
 "186": {
  "p": "An application creates a 60-byte message",
  "e": "Không có options: TCP header 20 byte, IP header 20 byte.\nKích thước IP datagram = 60 + 20 + 20 = 100 byte.\nTỉ lệ dữ liệu thực = 60 / 100 = 60%.\n40% còn lại là overhead do hai header."
 },
 "187": {
  "p": "The default TCP ports used by an FTP ser",
  "e": "FTP server dùng hai port TCP mặc định: port 21 cho kết nối điều khiển (control connection, gửi lệnh) và port 20 cho kết nối dữ liệu (data connection) ở chế độ active. Port 80 và 8080 dùng cho web (HTTP), port 110 là POP3, 1080 thường dùng cho proxy SOCKS."
 },
 "188": {
  "p": "In a UDP segment, the field that identif",
  "e": "UDP header 8 byte theo thứ tự: source port (byte 1–2), destination port (byte 3–4), length (byte 5–6), checksum (byte 7–8). Destination port xác định tiến trình nhận nên nằm ở byte 3 và 4. Vị trí này cố định vì UDP header luôn có kích thước 8 byte."
 },
 "189": {
  "p": "TCP and UDP operate at which of these la",
  "e": "TCP và UDP là hai giao thức của tầng giao vận (Transport), nằm giữa tầng ứng dụng và tầng mạng, cung cấp truyền thông logic giữa các tiến trình. Tầng mạng là nơi hoạt động của IP; tầng ứng dụng gồm HTTP, DNS, SMTP…; tầng trình diễn chỉ có trong mô hình OSI."
 },
 "190": {
  "p": "TCP works at which OSI layer?",
  "e": "TCP thuộc tầng giao vận (Transport layer, tầng 4 của OSI), cung cấp truyền dữ liệu tin cậy, hướng kết nối giữa các tiến trình. Tầng ứng dụng là nơi chạy HTTP, FTP; tầng mạng là IP; tầng liên kết dữ liệu xử lý frame trên một liên kết như Ethernet."
 },
 "191": {
  "p": "Which protocol does not guarantee that s",
  "e": "UDP là giao thức best effort: không báo nhận, không truyền lại, không đánh số thứ tự, nên dữ liệu có thể bị mất, trùng hoặc sai thứ tự mà bên gửi không biết. TCP ngược lại đảm bảo dữ liệu đến đầy đủ và đúng thứ tự. ASP và ARP không phải giao thức giao vận dùng để truyền dữ liệu ứng dụng giữa hai đầu."
 },
 "192": {
  "p": "Transport-layer protocols:",
  "e": "Theo giáo trình, tầng giao vận cung cấp truyền thông logic giữa các tiến trình (process) chạy trên các host khác nhau. Kiểm soát nội dung thông điệp và hành vi khi nhận thông điệp là việc của giao thức tầng ứng dụng. Truyền thông giữa hai máy tính (host) là tầng mạng; truyền dữ liệu giữa hai máy trên cùng một môi trường truyền là tầng liên kết dữ liệu."
 },
 "193": {
  "p": "The Length field of a UDP segment is 150",
  "e": "Trường Length của UDP là độ dài toàn bộ segment (header + dữ liệu), header UDP luôn 8 byte.\nPayload = 150 − 8 = 142 byte."
 },
 "194": {
  "p": "A user types http://www.tomang.net:3000.",
  "e": "Web server mặc định dùng port 80 (HTTP). Khi URL ghi rõ \":3000\", trình duyệt kết nối tới port 3000, tức server không dùng port mặc định. Port 3000 cũng không phải port chuẩn hay port dành riêng cho web (well-known port 80/443), mà là port do người quản trị tự cấu hình."
 },
 "195": {
  "p": "A UDP socket is identified by:",
  "e": "Theo giáo trình, UDP socket được xác định bởi bộ hai giá trị (destination IP address, destination port number). Khi segment UDP đến host, host chuyển nó tới socket có destination port tương ứng, nên các datagram có cùng địa chỉ IP đích và port đích sẽ vào cùng một socket dù đến từ nguồn khác nhau. Bộ bốn giá trị (IP và port nguồn, IP và port đích) là cách xác định TCP socket."
 },
 "196": {
  "p": "A TCP socket is identified by:",
  "e": "TCP socket được xác định bởi bộ bốn giá trị: source IP, source port, destination IP, destination port. Bên nhận dùng cả bốn giá trị để chuyển segment tới đúng socket, nhờ đó web server có thể có nhiều socket đồng thời cùng port 80, mỗi socket ứng với một client. Thiếu bất kỳ giá trị nào thì không phân biệt được các kết nối khác nhau."
 },
 "197": {
  "p": "A reliable data transfer (rdt) protocol ",
  "e": "Giao thức truyền tin cậy (rdt) cần thiết khi kênh bên dưới không tin cậy (có thể lỗi bit, mất gói, sai thứ tự), như IP best effort. Nếu kênh đã hoàn toàn tin cậy (rdt1.0) thì bên gửi chỉ cần gửi và bên nhận chỉ cần nhận, không cần ACK, checksum hay truyền lại."
 },
 "198": {
  "p": "The complexity of a reliable data transf",
  "e": "Giáo trình nêu rõ: đặc tính của kênh không tin cậy (có lỗi bit hay không, có mất gói hay không, có sắp xếp lại gói hay không) quyết định độ phức tạp của giao thức rdt. Ví dụ rdt2.x xử lý lỗi bit bằng checksum và ACK/NAK, rdt3.0 thêm timer để xử lý mất gói. Kiến trúc mạng, thiết bị hay khoảng cách không phải yếu tố quyết định."
 },
 "199": {
  "p": "Flow control means:",
  "e": "Kiểm soát luồng (flow control) là cơ chế bên nhận điều khiển bên gửi để bên gửi không làm tràn buffer của bên nhận do gửi quá nhiều, quá nhanh; trong TCP bên nhận thực hiện qua trường rwnd. Các ý cho rằng bên gửi điều khiển bên nhận, hoặc gửi theo yêu cầu người dùng, đều đảo ngược chiều điều khiển hoặc sai bản chất."
 },
 "200": {
  "p": "In connectionless demultiplexing, which ",
  "e": "Trong phân kênh không kết nối (UDP), socket chỉ được xác định bởi IP đích và port đích. Do đó mọi datagram có cùng destination port (tới cùng host) đều vào cùng một socket, bất kể IP nguồn hay port nguồn giống hay khác. Các ý ràng buộc thêm IP nguồn hoặc port nguồn là sai vì UDP không dùng các trường này để chọn socket."
 },
 "201": {
  "p": "A user types http://www.minhminh.net:333",
  "e": "Khi URL có \":3333\", trình duyệt kết nối tới port 3333 thay vì port mặc định 80 của HTTP. Đây là port do người quản trị tự chỉ định khi cấu hình server, không phải port mặc định, không phải port chuẩn và cũng không phải well-known port dành riêng cho web."
 },
 "202": {
  "p": "A TCP entity sends a SYNACK segment with",
  "e": "Acknowledgement number trong TCP là sequence number của byte tiếp theo mà bên gửi ACK đang chờ nhận. ACK = 110 nghĩa là đã nhận đủ đến byte 109 và chờ byte có sequence number 110. Nó không phải độ dài segment, không phải số byte sẽ nhận, và không phải sequence number của byte mà chính thực thể đó sẽ gửi."
 },
 "203": {
  "p": "The Length field of a UDP segment is 102",
  "e": "Length của UDP tính cả header 8 byte và dữ liệu.\nPayload = 1024 − 8 = 1016 byte."
 },
 "204": {
  "p": "TCP A sends 1500 bytes to B. The first s",
  "e": "Sequence number TCP đánh theo byte.\nSegment 1: seq = 200, chứa 1000 byte (byte 200 đến 1199).\nSegment 2: seq = 200 + 1000 = 1200, chở 500 byte còn lại (1200 đến 1699)."
 },
 "205": {
  "p": "The receive window (rwnd) field in the T",
  "e": "rwnd là lượng dữ liệu tối đa bên nhận còn có thể nhận thêm, bằng phần buffer còn trống (RcvBuffer trừ dữ liệu đã đệm chưa được ứng dụng đọc), chứ không phải toàn bộ kích thước buffer. Nó giới hạn bên gửi nhưng không phải là lượng tối đa bên gửi được gửi nói chung (còn bị giới hạn bởi cwnd), và không liên quan đến buffer của bên gửi."
 },
 "206": {
  "p": "The sequence number field in a TCP segme",
  "e": "Sequence number của một segment là số thứ tự (trong luồng byte) của byte dữ liệu đầu tiên trong segment đó, vì TCP đánh số theo byte chứ không theo segment từ 1 đến N. ACK tích lũy và \"sequence number của byte tiếp theo mong đợi từ phía kia\" là ý nghĩa của trường acknowledgement number."
 },
 "207": {
  "p": "When TCP detects loss by timeout, to avo",
  "e": "Khi mất gói được phát hiện do timeout, TCP xem đây là dấu hiệu tắc nghẽn nặng: đặt ssthresh = cwnd/2, đặt cwnd = 1 MSS và quay lại slow start. Giảm cwnd còn một nửa là phản ứng khi nhận 3 duplicate ACK (fast recovery của TCP Reno). Các giá trị 1/2 MSS hay 1/4 cửa sổ không có trong cơ chế của TCP."
 },
 "208": {
  "p": "The Length field in the IP header of a w",
  "e": "Web (HTTP) chạy trên TCP. Trường Length của IP là tổng độ dài datagram.\nIP header tối thiểu 20 byte, TCP header tối thiểu 20 byte.\nThông điệp ứng dụng tối đa = 1000 − 20 − 20 = 960 byte.\nNếu có options thì header lớn hơn và dữ liệu còn ít hơn, nên 960 là giá trị lớn nhất."
 },
 "209": {
  "p": "The Netstat command is used to:",
  "e": "Netstat hiển thị các kết nối mạng đang có (TCP/UDP) cùng địa chỉ, port cục bộ và từ xa, trạng thái (LISTENING, ESTABLISHED…). Xem cấu hình TCP/IP của card mạng là ipconfig; tìm đường đi của gói từ nguồn tới đích là tracert/traceroute; phân tích gói tin là việc của công cụ bắt gói như Wireshark."
 },
 "210": {
  "p": "Which command produces this output:\nProt",
  "e": "Kết quả có các cột Proto, Local Address, Foreign Address, State và các kết nối TCP ở trạng thái LISTENING, đúng định dạng đầu ra của netstat trên Windows. Ping in ra các dòng phản hồi kèm thời gian (time, TTL); tracert in danh sách các hop; ipconfig in địa chỉ IP, subnet mask, default gateway của card mạng."
 },
 "211": {
  "p": "Which equation best describes the UDP pr",
  "e": "UDP cung cấp cùng dịch vụ cơ bản của tầng giao vận như TCP (dồn kênh/phân kênh theo port, checksum) nhưng bỏ đi các cơ chế tin cậy: không kết nối, không ACK, không truyền lại, không kiểm soát luồng/tắc nghẽn. Vì vậy cách mô tả UDP = TCP trừ độ tin cậy là gần nhất. UDP không đồng nhất với IP, không dựa trên ICMP, và vẫn chạy trên IP nên không thể là TCP trừ IP."
 },
 "212": {
  "p": "Excluding options, how many bytes is the",
  "e": "TCP header phần cố định gồm: source port (2 byte), destination port (2), sequence number (4), acknowledgement number (4), header length/cờ (2), receive window (2), checksum (2), urgent pointer (2).\nTổng: 2 + 2 + 4 + 4 + 2 + 2 + 2 + 2 = 20 byte.\nCó options thì header có thể dài đến 60 byte."
 },
 "213": {
  "p": "Transport-layer demultiplexing is perfor",
  "e": "Phân kênh (demultiplexing) là việc host nhận dùng thông tin trong header (port, địa chỉ IP) để chuyển segment tới đúng socket, nên diễn ra ở phía nhận. Phía gửi thực hiện dồn kênh (multiplexing): gom dữ liệu từ nhiều socket và thêm header. Router chỉ xử lý đến tầng mạng nên không thực hiện phân kênh tầng giao vận."
 },
 "214": {
  "p": "Before exchanging data, what do the TCP ",
  "e": "Theo slide TCP connection management, trước khi trao đổi dữ liệu, bên gửi và bên nhận \"bắt tay\" để đồng ý thiết lập kết nối (mỗi bên biết bên kia sẵn sàng) và đồng ý các tham số kết nối (sequence number khởi đầu, kích thước rwnd…). Chỉ một trong hai ý là chưa đủ. Quy tắc đóng kết nối không cần thỏa thuận trước, việc đóng được thực hiện riêng bằng FIN/ACK khi kết thúc."
 },
 "215": {
  "p": "Which statement is correct about packet ",
  "e": "Phân mảnh (fragmentation) xảy ra khi datagram lớn hơn MTU của liên kết kế tiếp: router chia nó thành nhiều mảnh, mỗi mảnh mang thêm một IP header riêng, và chỉ được ráp lại ở máy đích. Thêm header, thêm xử lý và nếu mất một mảnh thì cả datagram phải gửi lại, nên phân mảnh ảnh hưởng đến tốc độ trao đổi dữ liệu của mạng (thường làm giảm hiệu suất). Nó không giảm thời gian xử lý, không làm tăng tốc độ và cũng không nhằm tăng tính linh hoạt của mạng."
 },
 "216": {
  "p": "To find which class an IP address belong",
  "e": "Trong địa chỉ phân lớp (classful), lớp được xác định bởi các bit đầu, tức giá trị octet đầu tiên: 0–127 lớp A, 128–191 lớp B, 192–223 lớp C, 224–239 lớp D, 240–255 lớp E. ARP chỉ ánh xạ IP sang MAC, mọi địa chỉ IPv4 đều có 3 dấu chấm, còn “DHCP address” không liên quan đến lớp địa chỉ."
 },
 "217": {
  "p": "In a TCP/IP network where every host use",
  "e": "Với mask 255.255.255.0 (/24), hai host cùng subnet khi ba octet đầu giống nhau. 192.168.15.1 và 192.168.15.254 cùng thuộc mạng 192.168.15.0/24. 192.168.1.3 và 192.168.100.1 khác octet thứ ba; 192.168.100.15 và 192.186.100.16 khác octet thứ hai (168 khác 186); 172.25.11.1 và 172.26.11.2 cũng khác octet thứ hai."
 },
 "218": {
  "p": "Given IP address 192.168.5.39/28, what i",
  "e": "/28 → mask 255.255.255.240, block size 16 ở octet cuối.\n39 = 00100111, AND với 240 = 11110000 → 00100000 = 32.\nĐịa chỉ mạng: 192.168.5.32 (dải .32–.47, broadcast 192.168.5.47).\n192.168.5.39 chỉ là một địa chỉ host, còn 192.168.5.0 là địa chỉ mạng nếu dùng /24, không phải /28."
 },
 "219": {
  "p": "In the address 200.23.16.0/23, the value",
  "e": "Trong ký hiệu CIDR a.b.c.d/x, x là số bit thuộc phần mạng (subnet/network prefix) của địa chỉ: ở đây 23 bit đầu là phần mạng, 9 bit còn lại (32 − 23) là phần host. Vì vậy 23 không phải số bit host, và CIDR không dùng để chỉ lớp A, B, C, D, E."
 },
 "220": {
  "p": "A class B address subnetted with netmask",
  "e": "Lớp B có mask mặc định /16 (255.255.0.0).\n255.255.240.0 = /20 (240 = 11110000) → mượn 20 − 16 = 4 bit.\nSố subnet = 2^4 = 16 (mỗi subnet có 2^12 − 2 = 4094 host).\nCác giá trị 2, 6, 30 không ứng với 4 bit mượn."
 },
 "221": {
  "p": "Which is a compressed form of the IPv6 a",
  "e": "IPv6 có hai quy tắc rút gọn: bỏ các số 0 đứng đầu trong mỗi nhóm (0F68 → F68, 0000 → 0), và thay một dãy liên tiếp các nhóm toàn 0 bằng “::” (chỉ được dùng một lần). 2001:F68:0:0:0:0:1986:69AF áp dụng quy tắc thứ nhất, 2001:F68::1986:69AF áp dụng thêm quy tắc thứ hai; cả hai đều biểu diễn đúng cùng một địa chỉ nên “Both are correct” đúng."
 },
 "222": {
  "p": "A router is a device used to:",
  "e": "Router là thiết bị tầng mạng, chức năng chính là định tuyến (routing) và chuyển tiếp gói giữa các mạng khác nhau dựa trên địa chỉ IP đích. “Lọc gói thừa” và “mở rộng mạng” là cách mô tả thiết bị khác (bridge/switch lọc frame theo MAC, repeater/hub mở rộng đoạn mạng), nên theo ngân hàng đề phương án “cả ba” không đúng."
 },
 "223": {
  "p": "The main functions of a router are:",
  "e": "Router kết nối các mạng khác nhau với nhau (network to network). Đồng thời router không chuyển tiếp broadcast tầng 2 sang cổng khác, nên mỗi cổng router là một broadcast domain riêng, tức router chia tách broadcast domain. Cả hai ý đều đúng nên chọn phương án gộp cả hai."
 },
 "224": {
  "p": "Which IP addresses are valid?",
  "e": "Mỗi octet IPv4 có giá trị 0–255. 192.168.1.2 và 10.20.30.40 đều hợp lệ (mọi octet ≤ 255), còn 255.255.255.256 sai vì 256 vượt quá 8 bit. Do đó đúng là phương án gồm cả 192.168.1.2 và 10.20.30.40."
 },
 "225": {
  "p": "Which IP address is in the same subnet a",
  "e": "Với /24, hai địa chỉ cùng subnet khi ba octet đầu giống nhau, ở đây là 192.168.1. 192.168.1.33 thuộc mạng 192.168.1.0/24 giống 192.168.1.10. 192.168.10.1 và 192.168.11.12 khác octet thứ ba; 192.168.1.256 không phải địa chỉ hợp lệ vì 256 > 255."
 },
 "226": {
  "p": "Which network service relies on ICMP?",
  "e": "Ping gửi ICMP Echo Request và chờ ICMP Echo Reply để kiểm tra khả năng tới được đích, nên nó dựa trên ICMP. DNS chạy trên UDP/TCP cổng 53, SMTP chạy trên TCP cổng 25, X Windows cũng dùng TCP; không dịch vụ nào trong số đó dựa trên ICMP."
 },
 "227": {
  "p": "The RIP protocol is implemented on:",
  "e": "RIP là giao thức định tuyến intra-AS kiểu distance vector, chạy trên các router để trao đổi thông tin định tuyến với router láng giềng (quảng bá qua UDP cổng 520). Host đầu cuối thường chỉ dùng default gateway, còn hub (tầng vật lý) và switch (tầng liên kết) không thực hiện định tuyến IP."
 },
 "228": {
  "p": "Which device can route a packet to the n",
  "e": "Router dùng địa chỉ IP đích tra bảng chuyển tiếp (forwarding table) để chọn cổng ra, đưa gói sang mạng kế tiếp trên đường đi. Bridge và switch là thiết bị tầng liên kết, chuyển tiếp frame theo địa chỉ MAC trong một LAN, không dùng IP đích và bảng định tuyến để chuyển gói giữa các mạng."
 },
 "229": {
  "p": "With subnet mask 255.255.255.224 and a h",
  "e": "255.255.255.224 = /27, block size 32 ở octet cuối.\n1 AND 224 = 0 → host thuộc mạng 192.168.1.0/27, dải .0–.31.\nBroadcast = 192.168.1.31.\n192.168.1.255 là broadcast nếu dùng /24, 192.168.1.15 là broadcast nếu dùng /28, còn 192.168.1.96 là địa chỉ mạng của một subnet /27 khác."
 },
 "230": {
  "p": "A class B network must be split into 3 s",
  "e": "Lớp B có mask mặc định /16. Cần 3 subnet → mượn n bit nhỏ nhất với 2^n ≥ 3 → n = 2 (được 4 subnet). Giáo trình dùng quy tắc 2^n; nếu theo quy ước cũ 2^n − 2 (bỏ subnet toàn 0 và toàn 1) thì phải mượn 3 bit.\nMask mới /18 = 255.255.192.0 (192 = 11000000).\n255.255.224.0 mượn 3 bit, nhiều hơn mức cần nên giảm số host không cần thiết; 255.255.255.224 mượn tới 11 bit; 255.0.0.255 không phải subnet mask hợp lệ vì các bit 1 không liên tục."
 },
 "231": {
  "p": "Which routing algorithm does OSPF use?",
  "e": "OSPF là giao thức link state: mỗi router flood thông tin trạng thái liên kết tới mọi router trong AS, nên mỗi router có bản đồ topology đầy đủ và chạy thuật toán Dijkstra để tính đường đi ngắn nhất. Flooding chỉ là cách phát tán thông tin, không phải thuật toán định tuyến của OSPF; distance vector và Bellman-Ford là nền tảng của RIP."
 },
 "232": {
  "p": "How many bytes are in the IPv6 header?",
  "e": "IPv6 dùng header cố định 40 byte: hai địa chỉ 128 bit chiếm 32 byte, 8 byte còn lại cho version, traffic class, flow label, payload length, next header và hop limit. 20 byte là kích thước header IPv4 tối thiểu (không có options); 30 và 50 byte không đúng."
 },
 "233": {
  "p": "A class C network is divided into 5 subn",
  "e": "Lớp C có mask mặc định /24. Cần 5 subnet → mượn n bit nhỏ nhất với 2^n ≥ 5 → n = 3 (8 subnet; kể cả theo cách tính cũ 2^3 − 2 = 6 ≥ 5 vẫn đủ).\nMask /27 = 255.255.255.224, mỗi subnet 2^5 − 2 = 30 host.\n255.255.255.240 (4 bit), .248 (5 bit), .252 (6 bit) cũng đủ số subnet nhưng mượn thừa bit, giảm số host không cần thiết; mask phù hợp là .224."
 },
 "234": {
  "p": "Which address belongs to class A?",
  "e": "Lớp A có bit đầu tiên bằng 0 (octet đầu 0–127). 01111010 = 122 → lớp A. Các địa chỉ còn lại đều bắt đầu bằng bit 1: 10001100 = 140 (lớp B), 11001111 = 207 và 11011010 = 218 (lớp C)."
 },
 "235": {
  "p": "IPv4 has 5 classes A-E. The class C addr",
  "e": "Lớp C có 3 bit đầu là 110, tức octet đầu từ 192 đến 223, nên dải là 192.0.0.0 đến 223.255.255.255. Dải 128–191 là lớp B, 224–239 là lớp D (multicast), 240–255 là lớp E (dự trữ)."
 },
 "236": {
  "p": "Which routing algorithm does RIP use?",
  "e": "RIP là giao thức distance vector: mỗi router gửi vector khoảng cách (metric là số hop, tối đa 15) cho các láng giềng theo chu kỳ khoảng 30 giây và cập nhật đường đi theo phương trình Bellman-Ford. Theo ngân hàng đề, tên thuật toán được chọn là “distance vector routing” (Bellman-Ford là phương trình nền tảng của nó); link state là thuật toán của OSPF, còn flooding không phải thuật toán định tuyến của RIP."
 },
 "237": {
  "p": "Which is a valid IPv6 address?",
  "e": "Địa chỉ IPv6 gồm đúng 8 nhóm 16 bit viết dạng hex. 1080:0000:0000:0000:0008:0800:200C:417A có đủ 8 nhóm nên hợp lệ. 1080:0000:0000:0008:0800:200C:417A chỉ có 7 nhóm mà không có “::”; 1080:0000:0000:0000:0000:0008:0800:200C:417A có tới 9 nhóm (144 bit); 1080::0008:0800:200C::417A dùng “::” hai lần nên không xác định được mỗi chỗ bao nhiêu nhóm 0, không hợp lệ."
 },
 "238": {
  "p": "How many IPv4 addresses are there?",
  "e": "Địa chỉ IPv4 dài 32 bit nên tổng số địa chỉ là 2^32 = 4.294.967.296 (khoảng 4,3 tỷ). Các giá trị 2^12, 2^22, 2^42 không ứng với độ dài địa chỉ IPv4."
 },
 "239": {
  "p": "A router operates at which OSI layer?",
  "e": "Router hoạt động ở tầng 3 (Network layer): đọc địa chỉ IP đích, tra bảng chuyển tiếp và định tuyến gói giữa các mạng. Tầng Data Link là nơi hoạt động của switch/bridge (dựa trên địa chỉ MAC); router không xử lý tới tầng Transport hay Application."
 },
 "240": {
  "p": "Which IP addresses are in the same subne",
  "e": "/28 → block size 16 ở octet cuối.\n56 AND 240 = 48 → địa chỉ mạng 131.107.2.48, broadcast 131.107.2.63.\nToàn bộ subnet: 131.107.2.48 đến 131.107.2.63 (host dùng được .49–.62).\nDải .49–.63 bỏ sót địa chỉ mạng, dải .48–.62 bỏ sót broadcast, còn .55–.126 vượt ra ngoài block 16 địa chỉ."
 },
 "241": {
  "p": "Which routing algorithms run on a gatewa",
  "e": "Gateway router nằm ở biên của AS: nó tham gia định tuyến intra-AS (ví dụ OSPF, RIP) cùng các router bên trong AS, đồng thời chạy định tuyến inter-AS (BGP) để trao đổi thông tin reachability với AS khác và phổ biến thông tin đó vào trong AS. Vì vậy nó chạy cả hai loại thuật toán."
 },
 "242": {
  "p": "Which solutions can address the shortage",
  "e": "IPv6 mở rộng không gian địa chỉ lên 128 bit, giải quyết tận gốc. NAT cho cả một mạng riêng dùng chung một (hoặc vài) địa chỉ public. Chia mạng con bằng subnet mask (cùng với CIDR) giúp cấp phát vừa đủ địa chỉ thay vì cả một mạng lớp A/B/C, giảm lãng phí. Theo ngân hàng đề, cả ba đều là giải pháp cho tình trạng thiếu địa chỉ IP."
 },
 "243": {
  "p": "Which device maintains and exchanges inf",
  "e": "Router chạy các giao thức định tuyến (như OSPF, RIP) để duy trì và trao đổi thông tin về trạng thái liên kết, topology của toàn mạng doanh nghiệp hay khuôn viên. Bridge chỉ học địa chỉ MAC trong LAN, repeater chỉ khuếch đại tín hiệu, còn connector (đầu nối) chỉ là phụ kiện vật lý."
 },
 "244": {
  "p": "Which address belongs to class A?",
  "e": "Lớp A có bit đầu bằng 0, octet đầu 1–126 (127 dành cho loopback). 10.1.1.1 có octet đầu 10 nên thuộc lớp A. 172.29.14.10 và 140.8.8.8 thuộc lớp B (128–191), 203.5.6.7 thuộc lớp C (192–223)."
 },
 "245": {
  "p": "The IPv6 address space is:",
  "e": "IPv6 dùng địa chỉ 128 bit (2^128 địa chỉ), viết thành 8 nhóm 16 bit dạng hex. 32 bit là độ dài địa chỉ IPv4; 64 bit chỉ là độ dài thường dùng của phần interface ID trong IPv6; 256 bit không đúng."
 },
 "246": {
  "p": "Which is the broadcast address of a clas",
  "e": "Mạng lớp B có 16 bit mạng và 16 bit host; broadcast là địa chỉ có phần host toàn bit 1, tức dạng x.y.255.255. Octet đầu 149 thuộc 128–191 (lớp B), nên broadcast của mạng 149.6.0.0 là 149.6.255.255. 149.256.255.255 không hợp lệ (256 > 255), còn 149.6.7.255 là broadcast của một mạng /24, không phải của mạng lớp B."
 },
 "247": {
  "p": "Which protocol belongs to the network la",
  "e": "IP là giao thức tầng mạng, chịu trách nhiệm định địa chỉ và chuyển datagram qua các mạng. TCP thuộc tầng giao vận; Telnet và FTP thuộc tầng ứng dụng."
 },
 "248": {
  "p": "IP address 203.162.0.11 belongs to which",
  "e": "Octet đầu 203 nằm trong khoảng 192–223 (3 bit đầu 110) nên 203.162.0.11 thuộc lớp C. Lớp A có octet đầu 0–127, lớp B 128–191, lớp D 224–239."
 },
 "249": {
  "p": "Which class of IP addresses has APNIC al",
  "e": "Theo ngân hàng đề (dựa trên thời kỳ địa chỉ phân lớp), các khối địa chỉ APNIC cấp cho Việt Nam được xếp vào lớp C, ví dụ dải 203.162.x.x quen thuộc của VNPT có octet đầu 203, thuộc khoảng 192–223. Lớp D dành cho multicast nên không được cấp cho mạng thông thường. Lưu ý hiện nay APNIC cấp phát theo khối CIDR chứ không theo lớp."
 },
 "250": {
  "p": "A router allows:",
  "e": "Router kết nối nhiều LAN/mạng khác nhau, định tuyến gói theo địa chỉ IP và không chuyển tiếp broadcast sang cổng khác (mỗi cổng là một broadcast domain riêng). Khuếch đại tín hiệu để mở rộng đoạn LAN là việc của repeater; nối nhiều máy tính lại với nhau là hub/switch; “chia collision domain nhưng không chia broadcast domain” mô tả switch/bridge."
 },
 "251": {
  "p": "The first byte of an IP address is 11100",
  "e": "11100001 = 225. Lớp D có 4 bit đầu là 1110, tức octet đầu 224–239 (multicast), nên 225 thuộc lớp D. Lớp B bắt đầu bằng 10, lớp C bằng 110, lớp E bằng 1111 (240–255)."
 },
 "252": {
  "p": "Which address is NOT in the same network",
  "e": "Mask 255.255.255.240 (/28) → block size 16 ở octet cuối.\n203.29.100.100, 203.29.100.110 và 203.29.100.98 đều thuộc mạng 203.29.100.96 (dải .96–.111).\n203.29.103.113 có octet thứ ba là 103 (khác 100) → thuộc mạng 203.29.103.112, khác mạng của các địa chỉ còn lại."
 },
 "253": {
  "p": "ICMP messages are carried inside:",
  "e": "ICMP được xem là nằm “ngay trên” IP ở tầng mạng: thông điệp ICMP được đóng gói trực tiếp làm payload của IP datagram (trường protocol = 1), không đi qua TCP hay UDP. Giáo trình viết: ICMP messages carried in IP datagrams."
 },
 "254": {
  "p": "The IP packet header contains:",
  "e": "Header IPv4 chứa cả địa chỉ IP nguồn (32 bit) và địa chỉ IP đích (32 bit): router dùng địa chỉ đích để chuyển tiếp, còn máy đích dùng địa chỉ nguồn để biết gửi phản hồi về đâu. Chỉ nêu một trong hai địa chỉ là chưa đủ, còn “No address” sai."
 },
 "255": {
  "p": "The format of a class A IP address is:",
  "e": "Lớp A: bit 1 bằng 0, 7 bit tiếp theo (bit 2–8) là NetID, 24 bit còn lại (bit 9–32) là HostID → 2^7 mạng, mỗi mạng 2^24 − 2 host. Dạng bit 0 nhưng NetID kéo dài tới bit 16 sai vì lớp A chỉ có 8 bit phần mạng; các dạng bắt đầu bằng “10” là của lớp B."
 },
 "256": {
  "p": "Which IP address is valid (as a host add",
  "e": "192.168.1.2 là địa chỉ host hợp lệ (lớp C, dải private). 230.20.30.40 thuộc khoảng 224–239 là lớp D (multicast), không gán cho một host; 255.255.255.255 là địa chỉ broadcast giới hạn. Vì vậy chỉ 192.168.1.2 đúng."
 },
 "257": {
  "p": "For 192.64.10.0/28, how many subnets and",
  "e": "192.64.10.0 có octet đầu 192 → lớp C, mask mặc định /24.\nSố bit mượn = 28 − 24 = 4 → 2^4 = 16 subnet.\nSố bit host = 32 − 28 = 4 → 2^4 − 2 = 14 host mỗi subnet.\n16 host là chưa trừ địa chỉ mạng và broadcast; 6 subnet/30 host ứng với /27 theo cách tính cũ; 8 subnet/32 host không khớp /28."
 },
 "258": {
  "p": "Which terms describe the data unit at th",
  "e": "Ở tầng mạng, đơn vị dữ liệu được gọi là datagram (cách gọi của giáo trình Kurose cho gói IP) hoặc packet (gói tin). Frame là đơn vị dữ liệu của tầng liên kết. Vì vậy chọn phương án gộp cả datagram và packet."
 },
 "259": {
  "p": "Which protocol do routers and hosts use ",
  "e": "ICMP (Internet Control Message Protocol) được host và router dùng để báo các lỗi tầng mạng (destination unreachable, TTL expired, …) và trao đổi thông tin điều khiển như echo request/reply. TCP và UDP là giao thức tầng giao vận; IP chỉ vận chuyển datagram, bản thân nó không có cơ chế báo lỗi."
 },
 "260": {
  "p": "How many IP addresses does a computer ac",
  "e": "Mỗi interface của router nối vào một mạng cần một địa chỉ IP thuộc mạng đó. Máy tính làm router giữa 2 mạng có 2 interface (mỗi bên một mạng), nên cần 2 địa chỉ IP."
 },
 "261": {
  "p": "Which protocols belong to the Internet l",
  "e": "Theo ngân hàng đề (và cách giáo trình Kurose trình bày), giao thức chính của tầng Internet là IP; ARP được giáo trình đặt ở tầng liên kết (Chương 5) vì nó ánh xạ địa chỉ IP sang MAC trong cùng một mạng, nên không được tính ở đây. FTP thuộc tầng ứng dụng. Do đó chỉ chọn IP, không chọn phương án gộp IP và ARP."
 },
 "262": {
  "p": "The main functions of a router are:",
  "e": "Giáo trình chia chức năng router thành hai phần: forwarding (data plane) chuyển gói từ liên kết vào tới liên kết ra phù hợp, và routing (control plane) chạy các giao thức/thuật toán định tuyến để xây dựng bảng chuyển tiếp. Cả hai đều là chức năng chính nên chọn phương án gộp cả hai."
 },
 "263": {
  "p": "The format of a class B IP address is:",
  "e": "Lớp B: hai bit đầu là 10, bit 3–16 (14 bit) là NetID, bit 17–32 (16 bit) là HostID → 2^14 mạng, mỗi mạng 2^16 − 2 host. Các dạng bắt đầu bằng bit 0 là lớp A; dạng “10” nhưng NetID chỉ tới bit 8 sai vì lớp B có 16 bit phần mạng."
 },
 "264": {
  "p": "IP is a protocol that is:",
  "e": "IP là giao thức không hướng kết nối (connectionless), cung cấp dịch vụ best effort: mỗi datagram được chuyển độc lập, không thiết lập kết nối trước, không đảm bảo tin cậy hay thứ tự, không có kiểm soát luồng và kiểm soát lỗi bằng truyền lại. Các đặc tính hướng kết nối, tin cậy, flow control và error control thuộc về TCP ở tầng giao vận."
 },
 "265": {
  "p": "Which address class allows borrowing 15 ",
  "e": "Bit mượn lấy từ phần host, và phải chừa lại ít nhất 2 bit host.\nLớp A: 24 bit host → mượn 15, còn 9 bit → 2^9 − 2 = 510 host/subnet, dùng được.\nLớp B: 16 bit host → mượn 15 còn 1 bit → 2^1 − 2 = 0 host, không dùng được.\nLớp C: chỉ có 8 bit host, không thể mượn 15 bit."
 },
 "266": {
  "p": "Network 192.168.0.32/27 has which usable",
  "e": "/27 → block size 32: địa chỉ mạng 192.168.0.32, broadcast 192.168.0.63.\nHost dùng được: từ .33 (mạng + 1) đến .62 (broadcast − 1).\nCác dải chứa .32 (địa chỉ mạng), .63 (broadcast) hoặc .64 (mạng kế tiếp) đều sai."
 },
 "267": {
  "p": "A link has an MTU of 1500 bytes. The lar",
  "e": "MTU là lượng dữ liệu lớn nhất mà một frame trên liên kết mang được, tức kích thước tối đa của IP datagram (tính cả IP header) đặt trong frame. Với MTU 1500 byte, gói lớn nhất gửi được là 1500 byte; gói lớn hơn phải phân mảnh. 1480 byte là phần dữ liệu tối đa sau khi trừ 20 byte IP header, không phải kích thước gói; 1600 vượt MTU."
 },
 "268": {
  "p": "In IPv4, class B has how many usable Net",
  "e": "Lớp B: 2 bit đầu cố định là 10, còn 14 bit NetID → 2^14 = 16384 mạng.\n16 bit HostID → 2^16 − 2 = 65534 host mỗi mạng (trừ địa chỉ mạng và broadcast).\nCác cặp còn lại không khớp cấu trúc 16 bit mạng/16 bit host của lớp B."
 },
 "269": {
  "p": "If 4 PCs are connected through a hub, ho",
  "e": "Hub là thiết bị tầng vật lý, chỉ lặp lại tín hiệu nên không cần địa chỉ IP. Chỉ 4 PC cần mỗi máy một địa chỉ IP, tổng cộng 4 địa chỉ."
 },
 "270": {
  "p": "The Network layer is responsible for:",
  "e": "Tầng mạng đưa gói từ host gửi đến host nhận qua nhiều router: routing xác định đường đi và forwarding chọn cổng ra phù hợp dựa trên địa chỉ IP đích. Đích của gói do tầng trên quyết định chứ không do tầng mạng; phát hiện mất gói và truyền lại là việc của TCP ở tầng giao vận; đóng gói vào frame là việc của tầng liên kết."
 },
 "271": {
  "p": "A link has an MTU of 2024 bytes. The lar",
  "e": "MTU 2024 byte nghĩa là gói (IP datagram) lớn nhất mà liên kết mang được đúng bằng 2024 byte. Gói 2032 byte vượt MTU và phải phân mảnh, còn 2000 hay 2008 byte nhỏ hơn mức tối đa cho phép."
 },
 "272": {
  "p": "The format of an IPv4 class A address is",
  "e": "Lớp A: bit 1 bằng 0, bit 2–8 (7 bit) là NetID, bit 9–32 (24 bit) là HostID. Các dạng bắt đầu bằng “10” là lớp B; dạng bit 0 nhưng NetID kéo dài tới bit 16 sai vì lớp A chỉ có 8 bit phần mạng."
 },
 "273": {
  "p": "The correct order when a host obtains an",
  "e": "DHCP gồm 4 bước (DORA): client broadcast DHCP Discover để tìm server, server trả DHCP Offer đề xuất địa chỉ, client gửi DHCP Request yêu cầu địa chỉ đó, server xác nhận bằng DHCP ACK. Các trình tự bắt đầu bằng Request, hoặc cho Offer đến sau ACK, đều sai thứ tự."
 },
 "274": {
  "p": "MTU (maximum transfer unit) is:",
  "e": "Theo giáo trình, MTU (maximum transfer unit) là kích thước lớn nhất của frame tầng liên kết có thể truyền trên một liên kết (“largest possible link-level frame”), và mỗi loại liên kết có MTU khác nhau. MTU là đặc tính của từng liên kết, không phải của cả đường đi từ nguồn tới đích, cũng không phải giới hạn dữ liệu của riêng bên gửi hay bên nhận."
 },
 "275": {
  "p": "The forwarding table in a router determi",
  "e": "Bảng chuyển tiếp (forwarding table) ánh xạ địa chỉ đích (theo prefix) sang liên kết ra: khi gói đến, router tra bảng để chọn liên kết đầu ra phù hợp tại router đó. Bảng không quyết định đích của gói (đã ghi trong IP header), không ghi giá trị cổng ra vào header, và chỉ quyết định bước kế tiếp chứ không phải toàn bộ đường đi đầu–cuối."
 },
 "276": {
  "p": "In a link-state routing algorithm:",
  "e": "Link state là thuật toán “toàn cục”: mỗi router broadcast trạng thái các liên kết của mình, nên mọi nút đều biết đầy đủ topology và chi phí của mọi liên kết, rồi chạy Dijkstra. Chỉ biết láng giềng là đặc điểm của distance vector (thuật toán phân tán); biết topology mà không biết chi phí thì không tính được đường đi chi phí thấp nhất."
 },
 "277": {
  "p": "The DHCP ACK message sent by the DHCP se",
  "e": "Theo giáo trình, DHCP trả về không chỉ địa chỉ IP cấp cho client mà còn địa chỉ router chặng đầu (first-hop router), tên và địa chỉ IP của DNS server, cùng network mask. Phương án đầy đủ nhất là phương án gồm client IP, first-hop router và tên + IP của DNS server; các phương án khác đều thiếu một phần thông tin."
 },
 "278": {
  "p": "The Hop limit field in the IPv6 header m",
  "e": "Hop limit trong IPv6 tương đương TTL của IPv4: là số hop tối đa còn lại mà gói được phép đi qua, mỗi router giảm giá trị này đi 1, khi về 0 gói bị hủy. Nó không tăng dần và không phải giá trị tối thiểu."
 },
 "279": {
  "p": "The purpose of ICMP is:",
  "e": "ICMP được host và router dùng để trao đổi thông tin tầng mạng, chủ yếu là báo lỗi (destination unreachable, time exceeded, …) cùng echo request/reply. Nó không mang thông điệp của ứng dụng, không phục vụ yêu cầu của người dùng và không định tuyến gói (đó là việc của các giao thức định tuyến)."
 },
 "280": {
  "p": "Which IPv4 header fields are used for fr",
  "e": "Khi phân mảnh, mọi mảnh của cùng một datagram mang cùng identifier (16 bit); flags có bit MF (more fragments) cho biết còn mảnh tiếp theo hay không; fragment offset (đơn vị 8 byte) cho biết vị trí dữ liệu của mảnh trong datagram gốc. Đích dùng ba trường này để ráp lại. Địa chỉ nguồn, địa chỉ đích hay length không phải các trường dành cho phân mảnh."
 },
 "281": {
  "p": "Which IP address is in the same subnet a",
  "e": "Với /24, cùng subnet khi ba octet đầu đều là 192.168.1, và chỉ 192.168.1.30 thỏa điều kiện này. 192.168.15.12 và 192.168.10.5 khác octet thứ ba; 192.168.1.256 không hợp lệ vì 256 > 255."
 },
 "282": {
  "p": "Which command is used to trace the route",
  "e": "Trên Windows, lệnh tracert liệt kê lần lượt các router (hop) mà gói đi qua tới đích cùng độ trễ của từng hop. nslookup dùng tra cứu DNS, ipconfig hiển thị cấu hình IP của máy, route dùng để xem/sửa bảng định tuyến."
 },
 "283": {
  "p": "The Length field in the IP header of a w",
  "e": "Gói web (HTTP) chạy trên TCP/IP:\nIP Length 1500 = IP header + TCP header + dữ liệu ứng dụng.\nTrừ IP header tối thiểu 20 byte và TCP header tối thiểu 20 byte: 1500 − 20 − 20 = 1460 byte.\n1480 mới chỉ trừ IP header (quên TCP header), 1500 là kích thước cả datagram, còn 1440 trừ thừa 20 byte (tương đương coi header có thêm 20 byte options), không phải giá trị tối đa."
 },
 "284": {
  "p": "The Tracert command is used to:",
  "e": "tracert (traceroute) gửi các gói với TTL tăng dần 1, 2, 3…; router nào làm TTL về 0 sẽ trả về ICMP Time Exceeded, nhờ đó liệt kê được các nút trên đường đi từ nguồn tới đích. Xem cấu hình TCP/IP là việc của ipconfig, phân tích gói là việc của công cụ bắt gói như Wireshark, còn kiểm tra lỗi/kết nối mạng nói chung thường dùng ping."
 },
 "285": {
  "p": "Which command shows the computer's IP ad",
  "e": "Lệnh ipconfig trên Windows hiển thị cấu hình TCP/IP của các card mạng: địa chỉ IP, subnet mask, default gateway (ipconfig /all còn cho thêm MAC, DNS, DHCP…). “IP” và “TCP_IP” không phải lệnh của Windows; ftp là chương trình truyền file."
 },
 "286": {
  "p": "Which command produces this output:\nRepl",
  "e": "Các dòng “Reply from … bytes=32 time=… TTL=…” cùng thống kê “Packets: Sent = 4, Received = 4, Lost = 0” là đầu ra đặc trưng của ping trên Windows, mặc định gửi 4 gói ICMP Echo Request 32 byte. Tracert in danh sách các hop trên đường đi, telnet mở phiên đăng nhập từ xa, ipconfig in cấu hình IP."
 },
 "287": {
  "p": "Which command produces this output:\n1   ",
  "e": "Đầu ra đánh số hop 1, 2, 3, mỗi hop có 3 giá trị thời gian kèm tên/IP của router (routerA, routerB rồi tới serverX) là đặc trưng của tracert: với mỗi giá trị TTL nó gửi 3 gói thăm dò. Ping chỉ in các dòng Reply từ đích; ping -a thêm phân giải tên của địa chỉ đích; netstat liệt kê các kết nối và cổng."
 },
 "288": {
  "p": "Use the IPconfig command when you want t",
  "e": "ipconfig dùng để xem cấu hình TCP/IP của các network adapter (IP, subnet mask, default gateway; /all cho thêm MAC, DNS…). Tìm đường đi của gói là tracert, phân tích gói là công cụ bắt gói như Wireshark, còn kiểm tra kết nối/lỗi mạng thường dùng ping."
 },
 "289": {
  "p": "The PING command is used to:",
  "e": "Ping gửi ICMP Echo Request và chờ Echo Reply để kiểm tra các máy trên mạng có liên lạc được với nhau hay không, kèm thời gian khứ hồi. Nó không kiểm tra phần cứng như ổ cứng, không đánh giá máy có “hoạt động tốt” hay không, và kiểm tra truy cập Internet chỉ là một trường hợp riêng (ping tới một host trên Internet) chứ không phải chức năng tổng quát."
 },
 "290": {
  "p": "Given this \"route print\" output on host ",
  "e": "Trong bảng route, dòng 172.16.9.12/255.255.255.255 trỏ về 127.0.0.1 (loopback) là route tới chính địa chỉ của máy, và các route ra mạng đều dùng interface 172.16.9.12. Vậy IP của host X là 172.16.9.12. 0.0.0.0 là default route, 127.0.0.1 là địa chỉ loopback, 172.16.9.0 là địa chỉ mạng của subnet /24 (default gateway là 172.16.9.1)."
 },
 "291": {
  "p": "Which protocols does the Traceroute prog",
  "e": "Theo giáo trình, traceroute gửi chuỗi UDP segment tới đích với TTL = 1, 2, …; router làm TTL hết hạn trả về ICMP Time Exceeded, còn khi tới đích, máy đích trả ICMP port unreachable (vì gói gửi tới một cổng khó có thật) để báo đã đến nơi. Do đó traceroute dùng UDP và ICMP (lệnh tracert của Windows thì dùng ICMP Echo thay cho UDP). Nó không dùng TCP và không liên quan tới IGMP."
 },
 "292": {
  "p": "Which TCP/IP utility is used to test net",
  "e": "Ping là tiện ích TCP/IP cơ bản để kiểm tra kết nối mạng: gửi ICMP Echo Request và chờ Echo Reply từ máy đích. route dùng để xem/sửa bảng định tuyến, arp xem bảng ánh xạ IP–MAC, netstat liệt kê các kết nối và thống kê giao thức."
 },
 "293": {
  "p": "In a bus network, all stations randomly ",
  "e": "Trong mạng bus, mọi trạm cùng gắn vào một đường truyền chung (broadcast link), nên chúng phải tranh nhau truy cập ngẫu nhiên vào môi trường truyền dẫn dùng chung đó; đây chính là bài toán mà các giao thức đa truy cập (multiple access) như ALOHA, CSMA/CD giải quyết. Network server, bộ nhớ đệm hay thiết bị kết nối mạng không phải là thứ các trạm tranh chấp trên bus."
 },
 "294": {
  "p": "The maximum segment length in 100BASE-TX",
  "e": "100BASE-TX (Fast Ethernet trên cáp xoắn đôi Cat5) giới hạn chiều dài mỗi đoạn cáp từ thiết bị đến switch/hub là 100 m, giống các chuẩn BASE-T khác. 550 m là cự ly điển hình của Gigabit trên cáp quang multimode (1000BASE-SX), còn 3 km hay 25 m không phải giới hạn của 100BASE-TX."
 },
 "295": {
  "p": "Which device is used at the center of a ",
  "e": "Trong topo hình sao (star), mọi máy nối về một thiết bị trung tâm; với Ethernet hiện đại thiết bị đó là switch (về bản chất là bridge nhiều cổng). NIC là card mạng gắn trên từng máy, port chỉ là cổng kết nối, còn repeater chỉ khuếch đại tín hiệu nối dài đoạn cáp, không đóng vai trò trung tâm của mạng sao chuyển mạch."
 },
 "296": {
  "p": "CSMA/CD is a random access method used i",
  "e": "CSMA/CD ra đời cho Ethernet dạng bus (cáp đồng trục), nơi mọi trạm dùng chung một đường truyền nên có thể xảy ra xung đột (collision) và cần phát hiện xung đột. Mạng ring dùng token passing; mạng sao dùng switch thì mỗi cổng là một liên kết riêng, không cần CSMA/CD."
 },
 "297": {
  "p": "Which access method listens to the chann",
  "e": "CSMA (Carrier Sense Multiple Access) nghĩa là \"nghe trước khi nói\": trạm cảm nhận kênh, chỉ truyền khi kênh rỗi; CSMA/CD bổ sung phát hiện xung đột khi đang truyền và là phương pháp của Ethernet. Token Ring và Token Bus không cảm nhận sóng mang mà chờ nhận token mới được truyền. Lưu ý CSMA/CA (dùng trong 802.11) cũng cảm nhận kênh trước khi truyền."
 },
 "298": {
  "p": "Hosts A and Z are on two different subne",
  "e": "ARP request là khung broadcast ở tầng liên kết, chỉ lan trong một mạng con (subnet); router không chuyển tiếp broadcast sang subnet khác. Z không nhận được yêu cầu, còn router (khi không bật proxy ARP) cũng không trả lời thay vì địa chỉ IP được hỏi không phải của nó, nên A không nhận được phản hồi. Đúng ra A phải ARP để lấy MAC của router (gateway) rồi gửi gói qua router."
 },
 "299": {
  "p": "In the OSI model, mapping a logical addr",
  "e": "Ánh xạ địa chỉ logic (IP) sang địa chỉ vật lý (MAC) do ARP đảm nhận, và theo giáo trình Kurose ARP được trình bày trong chương tầng liên kết dữ liệu, vì kết quả dùng để điền địa chỉ MAC đích vào khung. Tầng ứng dụng và tầng giao vận không xử lý địa chỉ vật lý; tầng mạng dùng địa chỉ IP để định tuyến chứ không tự gắn MAC vào khung."
 },
 "300": {
  "p": "Which service must the data link layer p",
  "e": "Dịch vụ cơ bản, bắt buộc của tầng liên kết là framing: đóng gói datagram của tầng mạng vào khung (frame) có header và trailer. Mã hóa bit thành tín hiệu vật lý là việc của tầng vật lý. Truyền tin cậy chỉ là dịch vụ tùy chọn (thường dùng trên liên kết không dây, ít dùng trên cáp đồng/quang). Vì mã hóa bit không thuộc tầng liên kết, phương án gộp cả đóng gói khung và mã hóa bit cũng sai."
 },
 "301": {
  "p": "Odd parity: one check bit is added so th",
  "e": "Chuỗi nhận 1000101010001 dài 13 bit.\nĐếm số bit 1: 5 (lẻ).\nVới parity lẻ, tổng số bit 1 lẻ nghĩa là kiểm tra chẵn lẻ đạt, nên chuỗi được coi là đúng.\nParity một bit chỉ phát hiện được số lẻ bit lỗi và không sửa được lỗi, nên các nhận định có lỗi, sửa được lỗi hay không xác định đều không phù hợp."
 },
 "302": {
  "p": "What happens to the data when a collisio",
  "e": "Khi xảy ra xung đột (collision), tín hiệu của hai trạm chồng lên nhau trên môi trường dùng chung nên dữ liệu bị hỏng, bên nhận không thể giải mã. Hub/switch không gửi lại dữ liệu; chính trạm gửi phải phát hiện xung đột, chờ backoff rồi tự truyền lại. Bên nhận cũng không thể khôi phục khung bị xung đột."
 },
 "303": {
  "p": "Fast Ethernet is also called:",
  "e": "Fast Ethernet là Ethernet 100 Mbps, thường gọi chung là 100BaseT (gồm 100BASE-TX, 100BASE-T4…). 10BaseT là Ethernet 10 Mbps. 100BaseFX cũng là Fast Ethernet nhưng chỉ là biến thể trên cáp quang, không phải tên gọi chung; 10BaseFX không phải Fast Ethernet."
 },
 "304": {
  "p": "A frame is the data unit of which layer?",
  "e": "Frame (khung) là đơn vị dữ liệu của tầng liên kết dữ liệu (Data Link): tầng này đóng gói datagram vào frame. Tầng vật lý làm việc với bit, tầng mạng với datagram/packet, tầng giao vận với segment."
 },
 "305": {
  "p": "Error control and flow control are perfo",
  "e": "Theo mô hình OSI, tầng liên kết dữ liệu cung cấp kiểm soát lỗi (phát hiện/sửa lỗi bằng parity, checksum, CRC) và điều khiển luồng (flow control) giữa hai nút kề nhau. Tầng vật lý chỉ truyền bit, tầng mạng lo định tuyến, tầng phiên quản lý phiên hội thoại. (Tầng giao vận cũng làm các việc này nhưng ở mức đầu-cuối và không có trong các lựa chọn.)"
 },
 "306": {
  "p": "Which protocol translates an IP address ",
  "e": "ARP (Address Resolution Protocol) phân giải địa chỉ IP thành địa chỉ MAC trong cùng một mạng LAN. RARP làm chiều ngược lại (MAC sang IP), ICMP dùng báo lỗi/chẩn đoán (ping), TCP là giao thức giao vận, không liên quan việc ánh xạ địa chỉ."
 },
 "307": {
  "p": "The process by which a host automaticall",
  "e": "DHCP gồm 4 bước theo thứ tự DORA:\n1. Client broadcast DHCP discover để tìm server.\n2. Server trả DHCP offer đề xuất một địa chỉ IP.\n3. Client gửi DHCP request yêu cầu nhận địa chỉ đó.\n4. Server xác nhận bằng DHCP ACK.\nCác trình tự còn lại đảo thứ tự: client không thể request trước khi discover và nhận offer, server cũng không ACK trước khi có request."
 },
 "308": {
  "p": "CSMA/CD stands for:",
  "e": "CSMA/CD là viết tắt của Carrier Sense Multiple Access with Collision Detection: cảm nhận sóng mang, đa truy cập, phát hiện xung đột. Các cách viết khác dùng sai từ (\"Collision Sense\", \"Collision Deterrence\", \"Carrier Detection\")."
 },
 "309": {
  "p": "What do the first three bytes of a MAC a",
  "e": "Địa chỉ MAC dài 48 bit (6 byte); 3 byte đầu là OUI (Organizationally Unique Identifier) do IEEE cấp cho nhà sản xuất NIC, 3 byte sau do nhà sản xuất gán riêng cho từng card. MAC không mã hóa vùng địa lý hay phiên bản card."
 },
 "310": {
  "p": "Which device connects networks and contr",
  "e": "Router hoạt động ở tầng mạng, nối các mạng khác nhau và không chuyển tiếp broadcast tầng 2, nên mỗi cổng router là một broadcast domain riêng. Switch và bridge chia nhỏ collision domain nhưng vẫn chuyển tiếp broadcast tới mọi cổng; hub thì lặp lại mọi tín hiệu, không kiểm soát gì."
 },
 "311": {
  "p": "Which is a layer-2 (MAC) address?",
  "e": "Địa chỉ MAC gồm 6 byte viết dạng hexa, ví dụ 00-00-12-34-FE-AA. \"192.201.63.251\" là địa chỉ IPv4; \"0000.1234.FEG\" chứa ký tự G không phải hexa và thiếu độ dài; \"19-22-01-63-25\" chỉ có 5 byte nên không đủ 48 bit."
 },
 "312": {
  "p": "CSMA/CD is which type of multiple access",
  "e": "Giáo trình chia giao thức đa truy cập thành ba nhóm: channel partitioning (TDMA, FDMA), random access (ALOHA, slotted ALOHA, CSMA, CSMA/CD, CSMA/CA) và taking turns (polling, token passing). CSMA/CD thuộc nhóm random access: trạm truyền ở tốc độ đầy đủ khi có dữ liệu, xung đột có thể xảy ra và được phát hiện, xử lý bằng backoff ngẫu nhiên."
 },
 "313": {
  "p": "Which standard specifies the Ethernet LA",
  "e": "IEEE 802.3 là chuẩn Ethernet, đặc tả tầng vật lý và phân lớp MAC (gồm CSMA/CD, định dạng khung). IEEE 802.2 chỉ đặc tả phân lớp LLC; Token Bus (802.4) và Token Ring (802.5) là các công nghệ LAN khác, không phải Ethernet."
 },
 "314": {
  "p": "Which MAC address is NOT valid?",
  "e": "Mỗi byte của địa chỉ MAC là 2 chữ số hexa, chỉ gồm 0-9 và A-F. Địa chỉ 00-4G-43-26-36-0D chứa ký tự G nên không hợp lệ; các địa chỉ còn lại đều đủ 6 byte và chỉ dùng ký tự hexa hợp lệ."
 },
 "315": {
  "p": "A hub allows:",
  "e": "Hub là điểm nối trung tâm, cho phép nhiều máy tính kết nối với nhau thành một đoạn LAN (cùng một collision domain). Hub không chặn broadcast và không định tuyến (đó là việc của router). Việc khuếch đại tín hiệu để nối dài một đoạn mạng là chức năng mô tả repeater; hub tuy là repeater nhiều cổng nhưng ngân hàng đề nhấn mạnh vai trò kết nối nhiều máy."
 },
 "316": {
  "p": "What happens when host A broadcasts an A",
  "e": "ARP request được gửi tới MAC broadcast FF-FF-FF-FF-FF-FF nên mọi host trong LAN đều nhận, nhưng chỉ host có IP trùng với IP được hỏi (B) mới trả lời. ARP reply là khung unicast gửi thẳng về A, chứa MAC của B. DNS phân giải tên miền chứ không trả MAC; các host khác không trả lời; router không trả lời hay chuyển tiếp ARP cho host cùng mạng."
 },
 "317": {
  "p": "A switch operates at which layer?",
  "e": "Switch là thiết bị tầng liên kết dữ liệu (tầng 2): nó đọc địa chỉ MAC đích trong khung Ethernet để chuyển tiếp có chọn lọc. Thiết bị tầng vật lý là hub/repeater; router hoạt động ở tầng mạng; tầng giao vận chỉ có ở host."
 },
 "318": {
  "p": "Ethernet uses which medium access method",
  "e": "Ethernet truyền thống (bus hoặc hub) dùng CSMA/CD: cảm nhận kênh trước khi truyền, phát hiện xung đột khi đang truyền rồi hủy và backoff theo binary exponential backoff. CSMA thuần không phát hiện xung đột, ALOHA không cảm nhận kênh, TDMA chia khe thời gian cố định, đều không phải cơ chế của Ethernet."
 },
 "319": {
  "p": "Which statement best describes a switch?",
  "e": "Switch dùng địa chỉ vật lý (MAC) trong khung để quyết định chuyển tiếp và hoạt động ở tầng Data Link của OSI. Tầng Physical chỉ xử lý bit, không đọc địa chỉ; thiết bị dùng địa chỉ IP ở tầng Network là router; và không có chuyện dùng địa chỉ vật lý ở tầng Network."
 },
 "320": {
  "p": "Which LAN technology uses CSMA/CD?",
  "e": "CSMA/CD là phương pháp truy cập của Ethernet (IEEE 802.3). Token Ring và FDDI đều dùng cơ chế token passing (nhóm taking turns), trạm chỉ được truyền khi giữ token nên không có xung đột cần phát hiện. Vì vậy ý nói tất cả đều dùng CSMA/CD là sai."
 },
 "321": {
  "p": "Which device reduces collisions?",
  "e": "Switch chia mỗi cổng thành một collision domain riêng và có bộ đệm, với kết nối full-duplex thì không xảy ra xung đột, nên giảm đáng kể collision. Hub lặp tín hiệu ra mọi cổng nên mọi máy cùng một collision domain; NIC và transceiver chỉ là thiết bị giao tiếp của từng máy."
 },
 "322": {
  "p": "To limit collisions, a network is split ",
  "e": "Để hạn chế xung đột, chia mạng thành các đoạn (segment) nhỏ nối với nhau bằng switch: switch chỉ chuyển tiếp khung sang đoạn cần thiết, mỗi đoạn là một collision domain riêng. Repeater và hub chỉ lặp tín hiệu nên gộp các đoạn thành một collision domain lớn; NIC không dùng để nối các đoạn mạng."
 },
 "323": {
  "p": "The string 00-08-ac-41-5d-9f could be:",
  "e": "00-08-ac-41-5d-9f gồm 6 byte viết dạng hexa phân cách bởi dấu gạch, đúng định dạng địa chỉ MAC 48 bit. Địa chỉ IPv4 là 4 số thập phân phân cách bởi dấu chấm; địa chỉ cổng (port) là một số nguyên 16 bit."
 },
 "324": {
  "p": "Which address does a switch use to decid",
  "e": "Switch tra địa chỉ MAC đích của khung trong switch table để biết chuyển ra cổng nào (hoặc flood nếu chưa biết). Địa chỉ MAC nguồn chỉ dùng để tự học (self-learning), ghi nhận máy gửi nằm sau cổng nào. Địa chỉ mạng và địa chỉ subnet là thông tin tầng 3, do router dùng."
 },
 "325": {
  "p": "Which service must the data link layer p",
  "e": "Framing, tức đóng gói datagram của tầng mạng vào khung, là dịch vụ cơ bản mà mọi giao thức tầng liên kết đều phải làm. Định tuyến là việc của tầng mạng; mã hóa bit thành tín hiệu là việc của tầng vật lý; truyền tin cậy chỉ là dịch vụ tùy chọn của tầng liên kết."
 },
 "326": {
  "p": "Two LAN segments are connected by a comp",
  "e": "Router cần một giao diện (interface) trên mỗi mạng mà nó nối tới. Nối hai đoạn LAN nên máy tính làm router phải có 2 card mạng, mỗi card mang một địa chỉ IP và MAC thuộc đoạn mạng tương ứng."
 },
 "327": {
  "p": "Which technology uses fixed-length frame",
  "e": "ATM (Asynchronous Transfer Mode) truyền dữ liệu trong các tế bào (cell) có độ dài cố định 53 byte. X.25 và Frame Relay dùng khung có độ dài thay đổi; ISDN là dịch vụ số hóa đường thuê bao dựa trên kênh, không dùng cell cố định."
 },
 "328": {
  "p": "The length of an ATM cell is:",
  "e": "Mỗi cell ATM dài cố định 53 byte: 5 byte header và 48 byte payload. Độ dài cố định và nhỏ giúp chuyển mạch bằng phần cứng nhanh và độ trễ ổn định. 1500 byte là MTU của Ethernet, còn 128 hay 512 byte không liên quan đến ATM."
 },
 "329": {
  "p": "ATM transmission speeds range from:",
  "e": "ATM thường được triển khai trên SONET/SDH với các tốc độ chuẩn 155,52 Mbps (OC-3/STM-1) và 622,08 Mbps (OC-12/STM-4), nên dải tốc độ điển hình là 155 Mbps đến 622 Mbps. Các dải còn lại không khớp với các tốc độ chuẩn của ATM nêu trong tài liệu."
 },
 "330": {
  "p": "IEEE 802 divides the OSI data link layer",
  "e": "IEEE 802 chia tầng liên kết dữ liệu thành hai phân lớp: LLC (Logical Link Control, IEEE 802.2) giao tiếp với tầng mạng và MAC (Medium Access Control) điều khiển truy cập môi trường truyền, đặc thù cho từng công nghệ (802.3, 802.11…). TCP/UDP là giao thức tầng giao vận, IP là tầng mạng, ARP/RARP là giao thức phân giải địa chỉ chứ không phải phân lớp."
 },
 "331": {
  "p": "The data rate of 1000Base-FX is:",
  "e": "Con số 1000 trong 1000Base-FX chỉ tốc độ 1000 Mbps (Gigabit Ethernet), \"Base\" là truyền dải cơ sở (baseband), \"FX\" là cáp quang. 10 Mbps là Ethernet chuẩn, 100 Mbps là Fast Ethernet, 10 Gbps là 10GBase."
 },
 "332": {
  "p": "The basic data rate of Fast Ethernet is:",
  "e": "Fast Ethernet (IEEE 802.3u, 100BaseT) có tốc độ cơ bản 100 Mbps, gấp 10 lần Ethernet 10 Mbps truyền thống. 1.000 Mbps là Gigabit Ethernet và 10.000 Mbps là 10 Gigabit Ethernet."
 },
 "333": {
  "p": "The data rates of WLAN 802.11b/g are:",
  "e": "802.11b đạt tốc độ tối đa 11 Mbps (DSSS, băng 2,4 GHz), còn 802.11g dùng OFDM cùng băng 2,4 GHz, đạt tối đa 54 Mbps. 108 Mbps chỉ là chế độ mở rộng độc quyền của một số hãng, không phải chuẩn; 100 Mbps và 2 Mbps cũng không phải tốc độ tối đa của các chuẩn này."
 },
 "334": {
  "p": "The operating frequency of WLAN 802.11g ",
  "e": "802.11g hoạt động ở băng tần 2,4 GHz (ISM), giống 802.11b nên tương thích ngược với 802.11b. Băng 5 GHz là của 802.11a (và 802.11ac); 2,3 GHz và 2,5 GHz không phải băng tần của 802.11g."
 },
 "335": {
  "p": "What is the function of a proxy?",
  "e": "Proxy là một máy đứng ra thay mặt cho một nhóm máy (client) để thực hiện dịch vụ, ví dụ proxy/web cache gửi yêu cầu HTTP thay client rồi trả kết quả và lưu cache. Thiết bị thu thập thống kê lưu lượng là công cụ giám sát mạng, không phải proxy, nên các ý \"tất cả đều đúng\" và \"tất cả đều sai\" đều không phù hợp."
 },
 "336": {
  "p": "A driver is:",
  "e": "Driver (trình điều khiển thiết bị) là phần mềm giúp hệ điều hành giao tiếp và điều khiển phần cứng, ví dụ driver của card mạng. Bản thân nó không phải phần cứng, thiết bị ngoại vi hay card; card mạng mới là phần cứng mà driver điều khiển."
 },
 "337": {
  "p": "Which protocol is used in WAN networks?",
  "e": "TCP/IP là bộ giao thức định tuyến được, dùng trên WAN và Internet. NetBEUI không định tuyến được nên chỉ dùng trong LAN nhỏ; DLC (Data Link Control) cũng chỉ hoạt động trong một mạng LAN (ví dụ kết nối máy in mạng). Vì vậy ý nói tất cả đều dùng cho WAN là sai."
 },
 "338": {
  "p": "Which protocols are used in LAN networks",
  "e": "Trong LAN có thể dùng nhiều bộ giao thức: TCP/IP (phổ biến nhất hiện nay), IPX/SPX (của Novell NetWare) và NetBEUI (của Microsoft cho mạng nhỏ). Cả ba đều là giao thức LAN nên đáp án bao gồm tất cả là đúng."
 },
 "339": {
  "p": "In an Ethernet frame, the address fields",
  "e": "Khung Ethernet chứa hai trường địa chỉ MAC 6 byte: địa chỉ đích và địa chỉ nguồn. Địa chỉ IP (IPv4 hay IPv6) nằm trong header của datagram tầng mạng, được đóng gói bên trong phần dữ liệu (payload) của khung, không phải trường địa chỉ của khung Ethernet."
 },
 "340": {
  "p": "What fields does each ARP table entry co",
  "e": "Theo giáo trình, mỗi mục trong bảng ARP có dạng < IP address; MAC address; TTL >, trong đó TTL (Time To Live) là thời gian sau đó ánh xạ bị xóa (thường 20 phút). Bộ chỉ có IP và MAC thiếu TTL; các bộ chứa IP nguồn/IP đích hay IP nguồn không mô tả đúng ánh xạ IP sang MAC của một nút."
 },
 "341": {
  "p": "Which multiple access methods use fixed ",
  "e": "Nhóm channel partitioning chia kênh thành các phần cố định và cấp riêng cho từng trạm: TDMA chia theo khe thời gian, FDMA chia theo dải tần. ALOHA, CSMA, CSMA/CD, CSMA/CA thuộc nhóm random access, không chia kênh cố định, nên mọi tổ hợp có chứa chúng đều sai."
 },
 "342": {
  "p": "How are forwarding-table entries built i",
  "e": "Switch là thiết bị plug-and-play, tự học (self-learning): khi nhận khung, nó ghi lại (MAC nguồn, cổng vào, TTL) vào switch table; khung tới MAC đích chưa biết thì flood. Bảng được xây dựng hoàn toàn tự động, không cần quản trị viên, người dùng hay hệ điều hành trên host cấu hình."
 },
 "343": {
  "p": "A Bridge device:",
  "e": "Bridge nối hai đoạn LAN và hoạt động như bộ lọc ở tầng 2: dựa vào MAC đích, nó chỉ chuyển tiếp khung sang đoạn kia khi đích không nằm cùng đoạn với nguồn, nhờ đó giảm lưu lượng và xung đột. Định tuyến gói là việc của router, khuếch đại tín hiệu là việc của repeater, nên ý gộp cả ba chức năng cũng sai."
 },
 "344": {
  "p": "The data unit of the Data Link layer is:",
  "e": "Đơn vị dữ liệu của tầng Data Link là frame (khung). Segment là của tầng giao vận, message là của tầng ứng dụng, datagram là của tầng mạng."
 },
 "345": {
  "p": "At the link layer, error detection works",
  "e": "Phát hiện lỗi không tin cậy 100%: nếu EDC' bằng EDC thì chỉ có thể kết luận không phát hiện được lỗi, vì vẫn có thể có lỗi không phát hiện được (undetected bit errors). Nếu hai giá trị khác nhau thì chắc chắn đã có lỗi, nên các ý nói khác nhau mà không có lỗi đều sai; ý nói bằng nhau là 100% không lỗi cũng sai."
 },
 "346": {
  "p": "At which layer of the TCP/IP model does ",
  "e": "Trong mô hình TCP/IP (5 tầng theo giáo trình), switch hoạt động ở tầng liên kết dữ liệu (link layer): nó xử lý khung Ethernet dựa trên địa chỉ MAC. Switch không đọc địa chỉ IP (tầng mạng), port (tầng giao vận) hay dữ liệu ứng dụng."
 },
 "347": {
  "p": "A twisted-pair cable connecting a networ",
  "e": "NIC và hub là hai loại thiết bị khác nhau (MDI và MDI-X), nên dùng cáp thẳng (straight-through): hai đầu bấm cùng một thứ tự, cùng theo T-568A hoặc cùng theo T-568B. Việc đổi chéo cặp 1,2 với 3,6, tức một đầu T-568A và đầu kia T-568B, là cáp chéo (crossover), dùng nối hai thiết bị cùng loại như PC-PC hay hub-hub."
 },
 "348": {
  "p": "How does the size (number of bits) of th",
  "e": "Theo giáo trình, trường EDC càng lớn thì khả năng phát hiện và sửa lỗi càng tốt, vì có nhiều bit dư thừa hơn để kiểm tra (ví dụ CRC r bit phát hiện mọi burst lỗi dài không quá r bit). Đổi lại là tốn thêm overhead. Một bit parity chỉ phát hiện được số lẻ bit lỗi, nên EDC nhỏ không thể tốt hơn."
 },
 "349": {
  "p": "Choose the correct definition of a MAC a",
  "e": "Địa chỉ MAC được nhà sản xuất ghi sẵn (burned in) vào ROM của card mạng (NIC), là duy nhất và do IEEE quản lý dải địa chỉ. Nó không do quản trị viên mạng gán như địa chỉ IP, nên các ý cho rằng quản trị viên gán hay tất cả đều đúng là sai."
 }
};
