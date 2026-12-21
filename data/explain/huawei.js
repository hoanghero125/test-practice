// Giải thích đáp án môn Huawei ICT, theo số câu. p = đầu câu hỏi (kiểm tra khớp), e = lời giải thích.
window.EXPLAIN_DATA = window.EXPLAIN_DATA || {};
window.EXPLAIN_DATA.huawei = {
 "1": {
  "p": "Which statement is false about single qu",
  "e": "Trong shell, mọi ký tự nằm giữa cặp nháy đơn đều được giữ nguyên nghĩa đen, kể cả dấu backslash, nên không thể “escape” một dấu nháy đơn bên trong nháy đơn. Vì vậy phát biểu cho rằng nháy đơn được escape bằng backslash có thể nằm trong nháy đơn là sai. Các ý còn lại đều đúng: nội dung được in nguyên văn, nháy đơn không thể lồng trong nháy đơn, và biến như $HOME không được thay giá trị (khác với nháy kép)."
 },
 "2": {
  "p": "A virtual machine (VM) has 2 GB of memor",
  "e": "Theo hướng dẫn cài đặt openEuler, khi RAM nhỏ hơn hoặc bằng 2 GB thì nên đặt swap bằng khoảng 2 lần dung lượng RAM; RAM lớn hơn thì swap có thể bằng RAM hoặc nhỏ hơn. Máy ảo có 2 GB RAM nên swap khuyến nghị là 2 × 2 GB = 4 GB. Các mức 2 GB, 1 GB, 512 MB thấp hơn mức khuyến nghị cho trường hợp RAM nhỏ này."
 },
 "3": {
  "p": "In openEuler, which of the following com",
  "e": "“fdisk -l” liệt kê các ổ đĩa cùng bảng phân vùng, dung lượng, sector; “df -h” hiển thị dung lượng đã dùng/còn trống của các file system đã mount theo đơn vị dễ đọc. Cả hai đều dùng để xem thông tin ổ đĩa. “mkfs -t” dùng để tạo (format) file system theo kiểu chỉ định, không phải để truy vấn; “parted -v” chỉ in ra phiên bản của công cụ parted."
 },
 "4": {
  "p": "Which of the following modes are support",
  "e": "LVS (Linux Virtual Server, cân bằng tải ở tầng 4 trong kernel) hỗ trợ ba chế độ cơ bản: NAT (director dịch địa chỉ cho cả chiều đi và về), TUN (đóng gói IP tunneling tới real server) và DR (Direct Routing, director chỉ đổi địa chỉ MAC, real server trả lời trực tiếp cho client). “KONG mode” không phải chế độ của LVS; Kong là tên một API gateway."
 },
 "5": {
  "p": "In openEuler, Vim is in normal mode and ",
  "e": "Con trỏ đang ở dòng 5: “4k” di chuyển lên 4 dòng nên tới dòng 1; “1G” nhảy tới dòng số 1; “gg” nhảy tới dòng đầu tiên của file. “G” (không kèm số) lại nhảy tới dòng cuối cùng của file nên không đưa con trỏ về dòng đầu."
 },
 "6": {
  "p": "Which of the following software package ",
  "e": "openEuler hỗ trợ đủ cả bốn cách: biên dịch từ mã nguồn (configure, make, make install), chạy trực tiếp file cài đặt dạng binary (ví dụ file .bin hoặc .run), cài gói RPM bằng lệnh “rpm”, và dùng trình quản lý gói “yum”/“dnf” để tự giải quyết phụ thuộc từ repository."
 },
 "7": {
  "p": "Which of the following statements are tr",
  "e": "Samba là phần mềm giúp Linux dùng giao thức SMB/CIFS, nhờ đó chia sẻ file được giữa Linux với Windows và giữa các máy Linux với nhau. Một máy cài Samba vừa có thể làm server chia sẻ file vừa có thể làm client truy cập chia sẻ của máy khác. Khi làm việc với Windows, Samba dùng NetBIOS (NetBIOS over TCP/IP) để phân giải tên và duyệt mạng theo cách Windows truyền thống. Vì vậy cả bốn phát biểu đều đúng."
 },
 "8": {
  "p": "Which of the following statements are tr",
  "e": "Cả bốn phát biểu đều đúng: “du” thống kê dung lượng đĩa mà một thư mục hoặc file chiếm dụng; “mount” gắn thiết bị/phân vùng vào một thư mục (mount point); “umount” gỡ thiết bị đã gắn; “fdisk -l” liệt kê chi tiết các ổ đĩa và bảng phân vùng."
 },
 "9": {
  "p": "Cron scheduled tasks usually include \">/",
  "e": "Tác vụ cron chạy nền không có terminal, nên mặc định output sẽ bị gửi thành mail cho người dùng. Thêm “>/dev/null 2>&1” sẽ chuyển stdout vào /dev/null và chuyển stderr (2) theo stdout (1), nhờ đó loại bỏ toàn bộ output, tránh sinh mail và file rác. Đây là cách viết rất phổ biến nên phát biểu đúng."
 },
 "10": {
  "p": "A user group can have multiple users, bu",
  "e": "Phát biểu sai ở vế sau. Trong Linux, một group có thể có nhiều user, và một user cũng có thể thuộc nhiều group: mỗi user có đúng một primary group (ghi trong /etc/passwd) và có thể có thêm nhiều supplementary group (ghi trong /etc/group, thêm bằng “usermod -aG”)."
 },
 "11": {
  "p": "PXE booting or virtual CD-ROM drives are",
  "e": "Theo ngân hàng đề, phát biểu sai. Cài đặt hàng loạt openEuler thường dùng PXE boot qua mạng kết hợp file trả lời tự động (kickstart) để cài cùng lúc cho nhiều máy. Virtual CD-ROM (gắn file ISO qua BMC như iBMC) là cách cài cho từng máy một, phù hợp cài đơn lẻ chứ không phải phương pháp cài hàng loạt."
 },
 "12": {
  "p": "In openEuler, the \"ps -ef | grep xxx\" co",
  "e": "“ps -ef” liệt kê toàn bộ tiến trình với thông tin đầy đủ (UID, PID, PPID, thời gian, lệnh). Dấu | chuyển output đó sang “grep xxx” để lọc ra các dòng chứa chuỗi “xxx”, tức các tiến trình có “xxx” trong thông tin. Kết quả thường có thêm chính dòng của lệnh grep. Phát biểu đúng."
 },
 "13": {
  "p": "openEuler can be installed using various",
  "e": "openEuler hỗ trợ nhiều cách cài đặt: từ CD/DVD-ROM, từ USB đã ghi file ISO, qua virtual CD-ROM (gắn ISO qua BMC từ xa) và qua mạng bằng PXE. Vì vậy phát biểu đúng."
 },
 "14": {
  "p": "In Linux, processes with higher priority",
  "e": "Vế đầu đúng (tiến trình có độ ưu tiên cao được lập lịch trước), nhưng vế sau sai. Trong Linux, giá trị PRI (và nice) càng nhỏ thì độ ưu tiên càng cao; PRI lớn nghĩa là độ ưu tiên thấp. Có thể giảm nice (ví dụ bằng “renice”) để tăng độ ưu tiên."
 },
 "15": {
  "p": "Which statement is false about the \"kill",
  "e": "“kill -15” gửi SIGTERM, tín hiệu mặc định của kill, yêu cầu tiến trình kết thúc một cách “êm” (được dọn dẹp, có thể bắt hoặc bỏ qua). Nó không “dừng vô điều kiện mà không kết thúc” tiến trình, nên phát biểu này sai. Các ý còn lại khớp với tài liệu: “kill -9” (SIGKILL) buộc kết thúc ngay, “kill -19” (SIGSTOP) tạm dừng tiến trình, “kill -1” là SIGHUP (hangup), được tài liệu gọi là “treo” tiến trình và thường dùng để yêu cầu daemon nạp lại cấu hình."
 },
 "16": {
  "p": "Which option displays the default shell ",
  "e": "Biến môi trường $SHELL lưu shell đăng nhập mặc định của user (lấy từ /etc/passwd), nên “echo $SHELL” hiển thị đúng thông tin cần. “echo $PATH” in danh sách thư mục tìm lệnh; “cat /etc/shells” liệt kê các shell hợp lệ có trên hệ thống, không cho biết shell của user; “echo $0” cho tên shell/chương trình đang chạy hiện tại, có thể khác shell mặc định."
 },
 "17": {
  "p": "In openEuler, configuration files are us",
  "e": "Trên openEuler (họ RHEL/CentOS), file cấu hình card mạng dạng ifcfg-<tên card> mặc định nằm trong /etc/sysconfig/network-scripts. /etc/profile là cấu hình môi trường shell toàn hệ thống, /etc/systemd chứa cấu hình systemd, còn /etc/passwd lưu thông tin tài khoản user."
 },
 "18": {
  "p": "Which of the following statements are tr",
  "e": "Khai báo NOPASSWD cho user trong /etc/sudoers giúp chạy “sudo” mà không bị hỏi mật khẩu; “sudo” cho phép user thường thực thi các lệnh vốn chỉ root mới được chạy. Hai ý về su bị đảo ngược: “su -” mở login shell nên chuyển cả danh tính lẫn môi trường shell sang root, còn “su” (không có dấu -) chỉ đổi danh tính, vẫn giữ môi trường của user cũ."
 },
 "19": {
  "p": "Which of the following statements are tr",
  "e": "“touch” dùng để cập nhật timestamp (thời gian truy cập/sửa đổi) của file, và nếu file chưa tồn tại thì tạo file rỗng. Lệnh này không xóa nội dung file (muốn làm rỗng file dùng “> file” hoặc “truncate”), cũng không thay đổi inode của file: file vẫn giữ nguyên số inode, touch chỉ cập nhật các trường thời gian (vốn lưu trong inode)."
 },
 "20": {
  "p": "You can use the \"route\" command to add r",
  "e": "Route thêm bằng lệnh “route add” chỉ được ghi vào bảng định tuyến của kernel trong bộ nhớ, nên có hiệu lực ngay nhưng sẽ mất khi khởi động lại. Muốn route tồn tại lâu dài phải ghi vào file cấu hình (ví dụ file route-<tên card> trong /etc/sysconfig/network-scripts hoặc qua nmcli). Vế “remain valid after a reboot” sai nên cả phát biểu sai."
 },
 "21": {
  "p": "Which command is used to view open files",
  "e": "“lsof” (list open files) liệt kê các file đang được tiến trình mở, gồm cả socket, thiết bị, thư viện. “mount” dùng để gắn file system, “ls” liệt kê nội dung thư mục, “find” tìm file theo điều kiện; không lệnh nào trong ba lệnh này cho biết file nào đang mở."
 },
 "22": {
  "p": "Which of the following is the default li",
  "e": "SSH (dịch vụ OpenSSH, sshd) mặc định lắng nghe ở cổng TCP 22. Cổng 23 là Telnet, 21 là kênh điều khiển FTP, 20 là kênh dữ liệu FTP (chế độ active)."
 },
 "23": {
  "p": "In Vim normal mode of Vim in openEuler, ",
  "e": "“yy” sao chép (yank) cả dòng hiện tại. Khi dán một dòng đã copy bằng “p” (chữ thường), Vim chèn nội dung xuống dưới dòng hiện tại; dùng “P” (chữ hoa) thì chèn lên trên. Vì vậy phát biểu đúng."
 },
 "24": {
  "p": "In openEuler, what is the maximum number",
  "e": "Với bảng phân vùng MBR (bối cảnh của câu hỏi), một ổ đĩa có tối đa 4 primary partition, vì bảng phân vùng trong MBR chỉ có 4 mục. Muốn nhiều hơn phải dùng 3 primary cộng 1 extended partition rồi tạo các logical partition bên trong. (Với GPT thì giới hạn lớn hơn nhiều, mặc định 128.)"
 },
 "25": {
  "p": "Which of the following statements is fal",
  "e": "“touch” chỉ tạo file rỗng (hoặc cập nhật timestamp), không tạo thư mục; muốn tạo thư mục phải dùng “mkdir”. Vì vậy phát biểu về touch là sai. Các phát biểu khác đúng: “mv” di chuyển/đổi tên, “rm” xóa (thư mục cần “-r”), “cp” sao chép (thư mục cần “-r”)."
 },
 "26": {
  "p": "A-Tune is an AI-powered automatic optimi",
  "e": "Theo tài liệu openEuler, A-Tune là engine tối ưu hiệu năng dựa trên AI: thu thập chỉ số hệ thống để nhận diện (profile) loại tải, rồi chọn bộ tham số cấu hình tối ưu tương ứng. Ngân hàng đề đánh giá phát biểu này là sai; điểm sai nhiều khả năng nằm ở cụm “intrusive system profiling”, vì A-Tune nhận diện tải qua các chỉ số hệ thống mà không cần can thiệp hay sửa mã ứng dụng."
 },
 "27": {
  "p": "In openEuler, which \"rpm\" command is use",
  "e": "“rpm -ivh” cài gói: -i là install, -v hiển thị chi tiết, -h in thanh tiến độ bằng ký tự #. “rpm -ql” liệt kê các file thuộc gói, “rpm -qi” xem thông tin mô tả gói (hai lệnh này là truy vấn), còn “rpm -e” gỡ cài đặt gói."
 },
 "28": {
  "p": "Which of the following statements are tr",
  "e": "ACL cho phép đặt quyền trên file cho từng user hoặc group cụ thể, chi tiết hơn bộ quyền owner/group/others truyền thống. “getfacl” xem ACL, “setfacl” thiết lập/sửa ACL, và “chacl” (có trong gói acl) cũng là lệnh thay đổi ACL của file. Cả bốn phát biểu đều đúng."
 },
 "29": {
  "p": "While you edit a text file using Vim in ",
  "e": "“:wq!” ghi file và thoát, dấu ! buộc thực hiện kể cả khi file là read-only (nếu user có quyền, ví dụ root). Thực tế lệnh này gõ sau khi nhấn “:” từ normal mode để vào command-line mode. “:wq” là lưu và thoát bình thường, không ép buộc; “:wq-f” và “:wq.force” không phải cú pháp hợp lệ của Vim."
 },
 "30": {
  "p": "In Linux, which of the following stateme",
  "e": "“chown” (change owner) đổi user sở hữu và/hoặc group sở hữu của file/thư mục, ví dụ “chown user:group file”. Đổi quyền đọc/ghi/thực thi là việc của “chmod”; đổi thư mục home của user dùng “usermod -d”; còn kiểu liên kết cứng/mềm được quyết định lúc tạo bằng “ln”, không do chown thay đổi."
 },
 "31": {
  "p": "In openEuler, which of the following com",
  "e": "Cả bốn lệnh đều xem được cấu hình/trạng thái thiết bị mạng: “nmcli device status” cho trạng thái các thiết bị do NetworkManager quản lý; “ip link show” hiển thị các interface ở tầng liên kết (MAC, MTU, trạng thái UP/DOWN); “ifconfig -a” liệt kê mọi interface kể cả đang tắt; “ip addr” hiển thị địa chỉ IP của các interface."
 },
 "32": {
  "p": "Compared with other open-source database",
  "e": "openGauss có các storage engine Astore (append update), Ustore (in-place update, phù hợp kịch bản cập nhật thường xuyên) và MOT (bảng tối ưu bộ nhớ); không có engine nào tên “Sstore”, nên phát biểu này sai. Các ý còn lại đúng: openGauss có tính năng AI như tự tinh chỉnh tham số (X-Tuner) và gợi ý index, và được phát hành theo giấy phép Mulan PSL v2, cho phép tự do sửa đổi, sử dụng."
 },
 "33": {
  "p": "Which of the following statements is tru",
  "e": "openGauss dùng kiến trúc đơn tiến trình, đa luồng: toàn bộ database chạy trong một tiến trình gaussdb, mỗi kết nối và các tác vụ nền được xử lý bởi các thread. Điều này khác PostgreSQL vốn dùng mô hình đa tiến trình, mỗi kết nối một process riêng. Client và server là hai tiến trình tách biệt giao tiếp qua mạng/socket, không chạy chung một tiến trình; “multi-process and multi-thread” cũng không đúng với kiến trúc này."
 },
 "34": {
  "p": "Which of the following gsql meta-command",
  "e": "Trong gsql (tương tự psql), “\\l” liệt kê tất cả database cùng owner, encoding, quyền truy cập. “\\dn” liệt kê các schema, “\\d” liệt kê bảng, view, sequence trong database hiện tại, còn “\\s” hiển thị lịch sử lệnh."
 },
 "35": {
  "p": "Which of the following statements are tr",
  "e": "Tablespace cho phép đặt dữ liệu theo tần suất sử dụng (bảng, index truy cập nhiều đặt trên SSD, dữ liệu ít dùng đặt trên HDD); khi phân vùng chứa database đầy mà chưa mở rộng được, có thể tạo tablespace ở phân vùng khác để dùng tạm. Mỗi tablespace tương ứng một thư mục trong file system, và user phải có quyền đọc ghi trên thư mục rỗng đó. Phát biểu “bảng nào cũng có thể có nhiều tablespace” sai: một bảng thông thường chỉ được đặt trong một tablespace (chỉ định bằng TABLESPACE khi tạo bảng)."
 },
 "36": {
  "p": "Which of the following statements are tr",
  "e": "Kiến trúc database đơn node không mở rộng được khi nhu cầu tăng, có nguy cơ mất dữ liệu khi node gặp sự cố vì không có bản sao dự phòng, và dễ gặp nghẽn hiệu năng do toàn bộ tải dồn vào một máy. Ý về tranh chấp tài nguyên sai ở chỗ “không giải quyết được”: khi ứng dụng và database chạy chung máy thì có thể tranh chấp tài nguyên, nhưng giải quyết được bằng cách tách ứng dụng và database ra các máy chủ khác nhau."
 },
 "37": {
  "p": "In the openGauss database, when the GRAN",
  "e": "Khi cấp quyền bằng “GRANT ... WITH GRANT OPTION”, người nhận được phép tiếp tục cấp chính quyền đó cho user khác. Nếu không có WITH GRANT OPTION thì người nhận chỉ được dùng quyền, không được cấp lại. Phát biểu đúng."
 },
 "38": {
  "p": "In the character type VARCHAR(n), \"n\" in",
  "e": "Theo tài liệu openGauss, trong kiểu VARCHAR(n) thì n là độ dài tính theo byte chứ không theo ký tự (khác PostgreSQL gốc, nơi n tính theo ký tự). Vì vậy với ký tự nhiều byte như tiếng Việt hay tiếng Trung, số ký tự lưu được có thể ít hơn n. Nếu muốn giới hạn theo số ký tự, openGauss có kiểu NVARCHAR2(n). Phát biểu đúng."
 },
 "39": {
  "p": "Which of the following openGauss command",
  "e": "openGauss dùng cú pháp SQL chuẩn “CREATE SCHEMA tên_schema” (có thể kèm AUTHORIZATION để chỉ định owner) để tạo schema. “ADD SCHEMA”, “GENERATE SCHEMA” và “NEW SCHEMA” không phải lệnh SQL hợp lệ."
 },
 "40": {
  "p": "Which of the following files is used to ",
  "e": "pg_hba.conf (host-based authentication) quy định chính sách xác thực client: loại kết nối, database, user, dải địa chỉ được phép và phương thức xác thực (ví dụ sha256, md5, trust). postgresql.conf chứa các tham số vận hành của database; pg_ident.conf ánh xạ tên user hệ điều hành sang user database; “pg_ctl.conf” không phải file cấu hình chuẩn (pg_ctl/gs_ctl là công cụ quản lý)."
 },
 "41": {
  "p": "Which of the following statements are tr",
  "e": "Cả bốn phát biểu đều đúng. Trong openGauss, khi tạo user, hệ thống tự tạo một schema trùng tên user đó. Schema giúp nhiều user làm việc trên cùng database mà không ảnh hưởng nhau, và các đối tượng trùng tên có thể tồn tại ở các schema khác nhau (phân biệt bằng schema.tên_đối_tượng). Mỗi database mặc định có schema “public”."
 },
 "42": {
  "p": "Which of the following system catalogs o",
  "e": "pg_user và pg_authid chứa thông tin về user/role cùng các quyền hệ thống như superuser, quyền tạo database, tạo role (pg_authid chỉ quản trị viên được xem); view information_schema.table_privileges cho biết quyền của từng role trên từng bảng. pg_shdepend chỉ ghi nhận quan hệ phụ thuộc giữa các đối tượng database và các đối tượng dùng chung như role (để kiểm tra khi xóa role), không phải nơi dùng để tra cứu quyền."
 },
 "43": {
  "p": "Which of the following openGauss tools c",
  "e": "gs_dump xuất dữ liệu của một database, còn gs_dumpall xuất toàn bộ các database cùng dữ liệu dùng chung như role, tablespace; cả hai đều là công cụ export. gs_restore làm chiều ngược lại, nhập (khôi phục) dữ liệu từ file do gs_dump tạo ra; gs_check dùng để kiểm tra môi trường và tình trạng hệ thống, không xuất dữ liệu."
 },
 "44": {
  "p": "In the openGauss database, the primary a",
  "e": "openGauss không tự động thiết lập chế độ primary/standby. Mặc định có thể cài ở dạng single-node; muốn có primary/standby phải khai báo các node standby trong file cấu hình cluster (XML) khi cài đặt hoặc cấu hình thêm sau đó. Vì vậy phát biểu sai."
 },
 "45": {
  "p": "Which of the following are Data Manipula",
  "e": "DML (Data Manipulation Language) là nhóm lệnh thao tác trên dữ liệu trong bảng: INSERT thêm dòng, UPDATE sửa dòng, DELETE xóa dòng. ALTER thay đổi cấu trúc đối tượng (bảng, cột, index) nên thuộc DDL (Data Definition Language)."
 },
 "46": {
  "p": "The \"commit\" command is used to commit a",
  "e": "COMMIT kết thúc transaction hiện tại và ghi vĩnh viễn mọi thay đổi trong transaction đó vào database; ngược lại ROLLBACK hủy các thay đổi. Phát biểu đúng."
 },
 "47": {
  "p": "If a database administrator wants to int",
  "e": "View PG_STAT_ACTIVITY hiển thị mỗi session một dòng, gồm pid, user, trạng thái, câu query đang chạy và thời điểm bắt đầu, nên quản trị viên lấy được pid của query chạy lâu rồi hủy bằng pg_cancel_backend(pid) hoặc pg_terminate_backend(pid). PG_USER chỉ chứa thông tin user, PG_STATS chứa thống kê dữ liệu theo cột cho bộ tối ưu, còn “PG_STAT_USER” không phải view có sẵn."
 },
 "48": {
  "p": "Which of the following openGauss command",
  "e": "DELETE là lệnh DML dùng để xóa các dòng trong bảng, có thể chọn dòng cần xóa bằng WHERE. DROP xóa hẳn cả đối tượng (bảng cùng cấu trúc); TRUNCATE làm rỗng toàn bộ bảng một lần, không lọc được bằng WHERE; UPDATE chỉ sửa giá trị của dòng chứ không xóa."
 },
 "49": {
  "p": "Which of the following statements about ",
  "e": "Bảng phân vùng (partitioned table) chia một bảng lớn thành nhiều khối vật lý nhỏ, độc lập theo một quy tắc (theo khoảng giá trị, danh sách, hash…), nhưng về logic vẫn là một bảng duy nhất. openGauss hỗ trợ nhiều kiểu phân vùng (range, list, hash, interval) chứ không chỉ range; có thể thêm/xóa phân vùng bằng ALTER TABLE ... ADD/DROP PARTITION; và bảng phân vùng vẫn JOIN được với bảng thường."
 },
 "50": {
  "p": "When you build open source software for ",
  "e": "Phát biểu sai là cho rằng Maven repository cung cấp mọi thư viện phụ thuộc, kể cả bản tối ưu cho Kunpeng. Thực tế nhiều thư viện có chứa mã native (.so) chỉ được build cho x86, không có sẵn bản ARM, nên phải tự biên dịch lại cho Kunpeng. Các ý còn lại mô tả đúng cơ chế Maven: tìm ở local repository trước, thiếu thì tải từ remote repository, và có thể cấu hình proxy/mirror để tải nhanh hơn."
 },
 "51": {
  "p": "In drive I/O subsystem tuning, which of ",
  "e": "Tối ưu subsystem I/O ổ đĩa tập trung vào: chọn thuật toán I/O scheduler và chính sách prefetch (đọc trước) phù hợp; chọn file system hiệu năng cao và chỉnh tham số block device; phân bổ bộ nhớ làm cache để giảm số lần truy cập đĩa. Cấu hình storage qua mạng (số kết nối, băng thông) thuộc phạm vi tối ưu mạng, không phải chiến lược chính khi tối ưu I/O ổ đĩa."
 },
 "52": {
  "p": "The \"-march\" option plays a crucial role",
  "e": "“-march” chỉ định phiên bản kiến trúc của bộ xử lý đích (ví dụ armv8.2-a), từ đó giới hạn tập lệnh mà compiler được phép sinh ra. Sinh mã độc lập địa chỉ (position-independent code) là việc của “-fPIC”/“-fPIE”. Tinh chỉnh mã theo đặc tính một dòng CPU cụ thể là vai trò của “-mtune” (hoặc “-mcpu”), không phải chức năng của “-march”."
 },
 "53": {
  "p": "A user is trying to port programs writte",
  "e": "Với ngôn ngữ biên dịch như C, C++, Go, mã nguồn phải qua compiler và assembler để thành lệnh máy, và vì tập lệnh x86 khác ARM (Kunpeng) nên phải biên dịch lại để chạy trên Kunpeng. Chương trình không tự “nạp thẳng” lệnh và dữ liệu vào CPU cache: hệ điều hành nạp chương trình vào bộ nhớ, còn cache do phần cứng tự quản lý. Mã máy phụ thuộc kiến trúc nên không thể chạy trên mọi bộ xử lý mà không xử lý gì thêm."
 },
 "54": {
  "p": "When using the system performance analys",
  "e": "Theo tài liệu Kunpeng DevKit, công cụ phân tích hiệu năng hệ thống (System Profiler) có chức năng phân tích hotspot function: với ứng dụng C/C++ có thể xem mã nguồn của hàm, mã assembly tương ứng và control flow graph (CFG) của các basic block trong mã assembly. Phát biểu đúng."
 },
 "55": {
  "p": "In the field of integrated circuits (IC)",
  "e": "Theo tài liệu Huawei, Kunpeng 920 có tối đa 64 core và được thiết kế theo dạng nhiều die: hai CPU die và một I/O die. Mỗi CPU die chứa nhiều cluster, mỗi cluster 4 core, tổng cộng tối đa 32 core trên một CPU die (2 die × 32 = 64 core). 64 là số core của cả chip, không phải của một die."
 },
 "56": {
  "p": "When you optimize the performance of the",
  "e": "Theo ngân hàng đề, các thao tác tối ưu hiệu năng là phân tích nguyên nhân rồi điều chỉnh phần mềm và cấu hình: dùng strace để tìm system call và hành vi bất thường, tinh chỉnh cấu hình kênh bộ nhớ để tận dụng băng thông, tối ưu thuật toán và mã để giảm tính toán thừa. Nâng cấp CPU hoặc thêm bộ nhớ là thay phần cứng, tốn chi phí và không xử lý nguyên nhân gây CPU cao, nên không được coi là thao tác tối ưu hiệu quả."
 },
 "57": {
  "p": "For the C or C++ source code \"c = a + b;",
  "e": "Kunpeng dùng kiến trúc ARM theo mô hình load/store: phép tính chỉ làm trên thanh ghi, nên cần 2 lệnh ldr nạp a và b từ bộ nhớ vào thanh ghi, 1 lệnh add cộng và 1 lệnh str ghi kết quả về c. x86 dùng lệnh mov cho cả việc nạp từ bộ nhớ vào thanh ghi lẫn ghi từ thanh ghi ra bộ nhớ, nên (không tối ưu) là 2 mov nạp, 1 add, 1 mov lưu. ldr/str không có trên x86, còn ARM không dùng mov để truy cập bộ nhớ."
 },
 "58": {
  "p": "The Kunpeng 920 processor features a pow",
  "e": "Kunpeng 920 đúng là có tối đa 64 core và 8 kênh DDR4 (8 memory controller), nhưng mỗi kênh có thể gắn tới 2 DIMM, nên một CPU hỗ trợ tối đa 16 thanh nhớ chứ không phải 8. Ví dụ server TaiShan 200 hai socket có 32 khe DIMM. Vế “up to eight DDR4 memory slots” sai nên phát biểu sai."
 },
 "59": {
  "p": "After successfully x86-based software is",
  "e": "Phát biểu không chính xác nhất là cho rằng mục tiêu cốt lõi của performance testing là bao phủ đầy đủ chức năng và kiểm tra từng chức năng chạy không lỗi; đó là mục tiêu của functional testing. Performance testing đo response time, throughput, độ ổn định dưới tải cao hoặc tải đỉnh, dùng công cụ như LoadRunner mô phỏng nhiều người dùng đồng thời để tìm điểm nghẽn, và có thể dựa trên các mô hình phương pháp như PTGM, GAME(A) để lập kế hoạch, thực hiện và phân tích kết quả."
 },
 "60": {
  "p": "Which of the following statements are tr",
  "e": "Load testing tăng dần tải cho tới khi hệ thống gặp nghẽn hoặc tài nguyên bão hòa để xác định năng lực; stress testing giữ hệ thống ở trạng thái bão hòa (CPU, bộ nhớ dùng cao) để kiểm tra độ ổn định; benchmark testing dùng phương pháp, công cụ, hệ thống test khoa học để đo và so sánh định lượng một chỉ số hiệu năng. Reliability testing chạy liên tục dưới một mức tải trong thời gian dài để xem hệ thống có ổn định không; nó tập trung vào độ bền lâu dài chứ không phải khả năng chịu tải tức thời, nên phát biểu đó sai."
 },
 "61": {
  "p": "Which of the following cannot be used fo",
  "e": "Kiểm tra tính nhất quán dữ liệu (data consistency) trên OBS được thực hiện bằng cách so khớp giá trị MD5/checksum khi tải lên, tải xuống. Theo tài liệu Huawei, obsutil, OBS SDKs và OBS Browser+ đều hỗ trợ kiểm tra MD5 này. “OBS Turbo” không phải công cụ truy cập hay kiểm tra dữ liệu OBS nên không dùng được cho việc này."
 },
 "62": {
  "p": "Which of the following descriptions of h",
  "e": "Quy trình dùng đĩa EVS theo đúng thứ tự logic: mua đĩa (chọn loại, dung lượng) → gắn (attach) đĩa vào ECS → đăng nhập ECS để khởi tạo (phân vùng, tạo file system, mount) → cuối cùng mới cấu hình tự động mount khi khởi động (ví dụ sửa /etc/fstab). Không thể gắn đĩa trước khi mua, và không thể cấu hình auto mount trước khi đĩa được gắn và khởi tạo, nên các thứ tự còn lại đều sai."
 },
 "63": {
  "p": "Object Storage Service (OBS) is a scalab",
  "e": "OBS có thể truy cập qua Console, OBS Browser+ (client đồ họa), obsutil, SDK/API, và các công cụ tương thích S3 như s3fs (mount bucket thành thư mục trên Linux). eSight là phần mềm quản lý mạng doanh nghiệp (network management) của Huawei, dùng để giám sát, quản lý thiết bị mạng, không phải công cụ truy cập OBS."
 },
 "64": {
  "p": "Which of the following are types of comp",
  "e": "Ảo hóa tính toán (compute virtualization) gồm ba thành phần: ảo hóa CPU, ảo hóa bộ nhớ (memory) và ảo hóa I/O, giúp nhiều VM dùng chung tài nguyên của máy chủ vật lý. “Hard disk virtualization” thuộc ảo hóa lưu trữ (storage virtualization), không phải ảo hóa tính toán."
 },
 "65": {
  "p": "Which of the following Huawei Cloud serv",
  "e": "Security Group (tường lửa ảo kiểm soát lưu lượng vào/ra ECS) và Anti-DDoS (chống tấn công từ chối dịch vụ phân tán) là các dịch vụ bảo mật mạng. Cloud Bastion Host (CBH) là dịch vụ quản lý, kiểm toán vận hành (O&M audit), còn Host Security Service (HSS) bảo vệ máy chủ (host security), nên hai dịch vụ này không xếp vào nhóm bảo mật mạng."
 },
 "66": {
  "p": "Which of the following statements about ",
  "e": "Network ACL là lớp bảo mật tùy chọn ở mức subnet, kiểm soát lưu lượng vào/ra các subnet được liên kết, nên ý này đúng. Security group mặc định cho phép toàn bộ lưu lượng đi ra và từ chối lưu lượng đi vào (trừ giữa các instance trong cùng nhóm). Theo tài liệu Huawei, security group lọc gói theo 3-tuple (protocol, port, địa chỉ đích/nguồn), network ACL lọc theo 5-tuple. Ý “ECS ở các VPC khác nhau nhưng cùng security group thì liên lạc được mặc định” sai: các VPC cách ly nhau, cần VPC peering hoặc cơ chế kết nối khác."
 },
 "67": {
  "p": "RAID 0 writes data to the mirror disk wh",
  "e": "Mô tả này là của RAID 1 (mirroring): dữ liệu ghi đồng thời lên đĩa chính và đĩa gương. RAID 0 là striping: chia dữ liệu thành các dải ghi song song lên nhiều đĩa để tăng hiệu năng, không có bản sao hay dữ liệu dư thừa, nên phát biểu là sai."
 },
 "68": {
  "p": "Resources used by Identity and Access Ma",
  "e": "IAM user là người dùng được tạo bên dưới một tài khoản (account) Huawei Cloud. Tài nguyên mà IAM user tạo và sử dụng thuộc về tài khoản đó, nên chi phí được tính vào tài khoản; IAM user không có tài khoản thanh toán riêng và không phải tự trả tiền. Phát biểu đúng."
 },
 "69": {
  "p": "Cloud Trace Service (CTS) records, queri",
  "e": "Cloud Trace Service (CTS) ghi lại các thao tác trên tài nguyên cloud thành trace, cho phép truy vấn, chuyển (transfer) trace sang OBS để lưu trữ lâu dài, mã hóa file trace (kết hợp KMS) và gửi thông báo khi có thao tác quan trọng (key event notification). Phát biểu đúng."
 },
 "70": {
  "p": "Huawei Cloud Auto Scaling enables rapid,",
  "e": "Auto Scaling (AS) hỗ trợ cả scale-out và scale-in tự động: chính sách (theo cảnh báo, theo lịch, định kỳ) có thể tự thêm hoặc bớt ECS theo tải. Việc giảm capacity không bắt buộc phải làm thủ công, nên phát biểu là sai."
 },
 "71": {
  "p": "Which of the following is not a data agg",
  "e": "Theo tài liệu Huawei, Cloud Eye tổng hợp (rollup) dữ liệu giám sát theo các chu kỳ 5 phút, 20 phút, 1 giờ, 4 giờ và 1 ngày (24 giờ). 72 giờ không phải chu kỳ tổng hợp của Cloud Eye."
 },
 "72": {
  "p": "Which of the following statements about ",
  "e": "Infrequent Access storage dành cho dữ liệu ít truy cập nhưng khi cần thì vẫn phải phản hồi nhanh (truy xuất ngay, không cần restore), nên câu “requires no quick response” là sai. Các phát biểu còn lại đúng: Standard cho dữ liệu truy cập thường xuyên, độ trễ thấp, throughput cao; Archive cho dữ liệu hiếm truy cập (khoảng mỗi năm một lần); Deep Archive cho dữ liệu gần như không truy cập (vài năm một lần)."
 },
 "73": {
  "p": "An enterprise that plans to deploy its s",
  "e": "PaaS (Platform as a Service) cung cấp nền tảng (middleware, runtime, database…) để khách hàng tự phát triển ứng dụng mà không cần quản lý phần cứng và OS bên dưới, đúng tình huống đề bài. IaaS chỉ cung cấp hạ tầng, khách hàng vẫn phải lo OS; SaaS cung cấp ứng dụng hoàn chỉnh, không tự phát triển; FaaS là mô hình serverless chạy theo hàm."
 },
 "74": {
  "p": "A tenant deploys services that need to a",
  "e": "Gom nhiều EIP vào một shared bandwidth giúp các ECS dùng chung một băng thông, tận dụng việc các ECS không cùng lúc đạt đỉnh, nên giảm chi phí so với mua băng thông riêng cho từng EIP. Gắn EIP tính phí theo bandwidth cho từng ECS làm chi phí tăng theo số máy. Bandwidth add-on package dùng để tăng băng thông tạm thời. Enhanced 95th percentile billing hướng tới khách hàng dùng băng thông rất lớn, không phải cách tiết kiệm phù hợp ở đây."
 },
 "75": {
  "p": "The RAID technology combines multiple in",
  "e": "RAID 1 có đĩa gương, chịu được hỏng một đĩa trong cặp. RAID 5 dùng một khối parity phân tán, chịu được hỏng 1 đĩa. RAID 6 dùng hai parity, chịu được hỏng đồng thời 2 đĩa. RAID 0 chỉ striping, không có dư thừa, hỏng một đĩa là mất dữ liệu, nên không có khả năng chịu lỗi."
 },
 "76": {
  "p": "The virtualization technology allows mul",
  "e": "Ảo hóa dùng hypervisor để chia tài nguyên CPU, bộ nhớ, I/O của một máy chủ vật lý cho nhiều VM chạy độc lập. Nhờ đó một máy chủ phục vụ nhiều workload thay vì chạy non tải, làm tăng hiệu suất sử dụng tài nguyên vật lý. Phát biểu đúng."
 },
 "77": {
  "p": "When adding security group rules, comply",
  "e": "Nguyên tắc least privilege yêu cầu chỉ mở đúng port, giao thức và dải IP nguồn cần thiết. 0.0.0.0/0 nghĩa là cho phép mọi địa chỉ IP, nếu dùng cho port quản trị (như SSH 22, RDP 3389) sẽ phơi máy chủ ra Internet, tăng nguy cơ bị tấn công. Phát biểu đúng."
 },
 "78": {
  "p": "By minimizing access delays, Content Del",
  "e": "Phát biểu sai là việc nói CDN không dùng cho livestream hay dịch vụ yêu cầu thời gian thực cao. Theo tài liệu Huawei, CDN tăng tốc cả nội dung tĩnh và động (whole site acceleration), và livestream của Huawei Cloud cũng được phân phối qua mạng CDN. Các ý còn lại đúng: CDN đưa nội dung từ origin tới các PoP gần người dùng, dùng cache nhiều tầng và SSD để tăng hit ratio, cấu hình domain đơn giản và có open API."
 },
 "79": {
  "p": "Which of the following database engines ",
  "e": "Câu hỏi này theo ngữ cảnh Huawei Cloud RDS for MySQL. Theo tài liệu Huawei, RDS for MySQL 5.6 trở lên chỉ hỗ trợ storage engine InnoDB (có transaction, crash recovery, phù hợp cho sao lưu và HA). Các engine MyISAM, FEDERATED và Memory không được hỗ trợ. Lưu ý MySQL bản gốc vẫn có các engine này; giới hạn ở đây là của dịch vụ RDS."
 },
 "80": {
  "p": "Which of the following are factors to co",
  "e": "Thiết kế data center cloud phải cân nhắc đủ các yếu tố: độ tin cậy (reliability: dự phòng, HA, DR), hiệu năng (performance) đáp ứng tải nghiệp vụ, khả năng mở rộng (scalability) khi nhu cầu tăng, và bảo mật (security) cho dữ liệu, mạng, truy cập. Cả bốn yếu tố đều cần thiết."
 },
 "81": {
  "p": "E-commerce promotions such as flash sale",
  "e": "Cloud Eye giám sát các metric của ECS như CPU usage, memory, disk, network. Người dùng có thể tạo alarm rule với ngưỡng (ví dụ CPU > 80%), khi vượt ngưỡng Cloud Eye kích hoạt cảnh báo và gửi thông báo (qua SMN: SMS, email…) để xử lý kịp thời, rất phù hợp kịch bản flash sale. Phát biểu đúng."
 },
 "82": {
  "p": "Which of the following statements is fal",
  "e": "EIP là tài nguyên theo region, chỉ gắn được với tài nguyên cloud (ECS, NAT gateway, ELB…) cùng region, nên câu “EIP và tài nguyên có thể khác region” là sai. Các ý còn lại đúng: EIP đang gắn phải gỡ (unbind) mới giải phóng được; mỗi EIP chỉ gắn với một tài nguyên tại một thời điểm; EIP không đổi khi khởi động hay dừng ECS."
 },
 "83": {
  "p": "Cloud Trace Service (CTS) provides onlin",
  "e": "Giám sát các metric cơ bản (CPU, memory, disk) của CCE, ECS, BMS và sinh cảnh báo khi bất thường là chức năng của Cloud Eye, không phải CTS, nên đó là phát biểu sai. CTS là dịch vụ audit: ghi lại các thao tác thêm, xóa, sửa trên tài nguyên kèm kết quả, hỗ trợ lọc trace để tìm thao tác bất thường khi có sự cố, và khai thác dữ liệu trace cho phân tích an ninh, theo dõi tài nguyên."
 },
 "84": {
  "p": "An access control list (ACL) is a list o",
  "e": "ACL là danh sách quy tắc chỉ định đối tượng được cấp quyền (grantee) và quyền tương ứng. Theo tài liệu OBS của Huawei Cloud, ACL cấp quyền đọc/ghi cho một tài khoản (account), và quyền đã cấp cho account cũng tự động áp dụng cho mọi IAM user thuộc account đó. Như vậy một ACL có tác dụng cho cả account lẫn các user bên dưới, nên câu khẳng định ACL không thể áp dụng cho cả account và user là sai. Nếu cần phân quyền khác nhau cho từng IAM user thì dùng bucket policy thay vì ACL."
 },
 "85": {
  "p": "Compared with traditional file storage, ",
  "e": "Theo tài liệu Huawei, ưu điểm của SFS so với file storage truyền thống gồm: hiệu năng và độ tin cậy cao, mở rộng linh hoạt nhanh (elastic scaling) theo nhu cầu, chi phí thấp và dễ dùng (trả theo dung lượng dùng, không cần tự dựng NAS). Câu “dung lượng file system lớn hơn file storage truyền thống” không phải ưu điểm được nêu, vì dung lượng phụ thuộc cấu hình và gói dịch vụ chứ không phải so sánh tuyệt đối."
 },
 "86": {
  "p": "Which of the following can be used to co",
  "e": "VPN tạo đường hầm mã hóa qua Internet, còn Direct Connect là đường truyền vật lý riêng, cả hai đều dùng để kết nối data center on-premises với VPC. VPC peering chỉ kết nối giữa hai VPC trên cloud. NAT gateway (đề ghi “NET gateway”) cung cấp dịch chuyển địa chỉ để ECS truy cập Internet hoặc công bố dịch vụ ra Internet, không dùng để nối data center với VPC."
 },
 "87": {
  "p": "Which of the following statements is tru",
  "e": "Supervised learning học từ dữ liệu có nhãn (label), unsupervised learning học từ dữ liệu không nhãn, nên ý này đúng. Reinforcement learning hướng tới tối đa hóa phần thưởng tích lũy (reward), không phải tối thiểu hóa loss trên dữ liệu có nhãn. Các neuron không bắt buộc dùng cùng activation function (ví dụ ẩn dùng ReLU, đầu ra dùng softmax). Regression dự đoán giá trị liên tục, không phải chỉ dùng cho phân loại."
 },
 "88": {
  "p": "Which of the following statements about ",
  "e": "Phát biểu sai là Ascend chỉ dùng được trên nền tảng phần mềm của Huawei. Qua lớp CANN và các adapter, Ascend hỗ trợ nhiều framework như TensorFlow, PyTorch bên cạnh MindSpore. Các ý còn lại đúng: Ascend là bộ xử lý thiết kế cho tính toán AI, hỗ trợ cả huấn luyện và tăng tốc suy luận (inference) mô hình deep learning."
 },
 "89": {
  "p": "Which of the following statements is fal",
  "e": "MindSpore có cơ chế tự động vi phân (automatic differentiation), tự tính gradient cho backpropagation, nên câu nói phải viết tay code backpropagation là sai. Các ý còn lại đúng: MindSpore nạp dữ liệu qua Dataset API, huấn luyện và đánh giá qua Model API (train, eval), và chạy được trên CPU, GPU, Ascend."
 },
 "90": {
  "p": "Which of the following statements is tru",
  "e": "ModelArts cung cấp trực quan hóa quá trình huấn luyện (theo dõi loss, accuracy, dùng các công cụ như TensorBoard) nên ý này đúng. Các ý còn lại sai: ModelArts hỗ trợ cả machine learning truyền thống chứ không chỉ deep learning; có chức năng gán nhãn dữ liệu (data labeling); dữ liệu huấn luyện thường lấy từ OBS và các nguồn cloud, không chỉ dữ liệu cục bộ."
 },
 "91": {
  "p": "Which of the following is a machine lear",
  "e": "scikit-learn là thư viện machine learning truyền thống (hồi quy, SVM, cây quyết định, clustering…). PaddlePaddle và MindSpore là các framework deep learning. ONNX không phải framework phát triển mà là định dạng trao đổi mô hình (Open Neural Network Exchange) giữa các framework."
 },
 "92": {
  "p": "Which of the following statements about ",
  "e": "K-fold chia dữ liệu thành k tập con; mỗi lượt lấy một tập con làm validation và k−1 tập còn lại để train, nên mỗi tập con đều lần lượt làm validation set. K-fold chỉ giúp đánh giá mô hình ổn định hơn và phát hiện overfitting, tự nó không ngăn overfitting. k lớn hơn không đảm bảo đánh giá chính xác hơn, chi phí tính toán tăng và phương sai ước lượng có thể tăng."
 },
 "93": {
  "p": "Which of the following is not a paramete",
  "e": "tf.keras.layers.MaxPooling2D có các tham số pool_size, strides, padding và data_format. Lớp pooling chỉ lấy giá trị lớn nhất trong cửa sổ, không có trọng số và không áp dụng activation, nên không có tham số activation (tham số này có ở Dense, Conv2D)."
 },
 "94": {
  "p": "Which of the following is not improved b",
  "e": "Leaky ReLU, ELU và SeLU (SELU) đều là các biến thể cải tiến từ ReLU, xử lý phần giá trị âm để tránh vấn đề “dying ReLU”. RMSprop không phải activation function mà là thuật toán tối ưu (optimizer) điều chỉnh learning rate thích nghi."
 },
 "95": {
  "p": "Which of the following statements about ",
  "e": "ModelArts hỗ trợ huấn luyện phân tán (distributed training) trên nhiều node/GPU/Ascend, có công cụ gán nhãn và xử lý dữ liệu, và có tính năng tự động tinh chỉnh hyperparameter. Câu nói ModelArts chỉ dùng để phát triển mô hình phân loại ảnh là sai: nền tảng hỗ trợ nhiều loại bài toán như object detection, NLP, dự đoán, âm thanh…"
 },
 "96": {
  "p": "Which of the following statements about ",
  "e": "Hai phát biểu sai: learning rate lớn hơn không chắc hội tụ nhanh hơn, nếu quá lớn có thể dao động quanh cực tiểu hoặc phân kỳ; gradient descent không chỉ giải hồi quy tuyến tính mà dùng cho mọi hàm loss khả vi (logistic regression, neural network…). Hai ý còn lại đúng: gradient descent dùng để tối thiểu hóa loss, và batch gradient descent dùng toàn bộ dataset cho mỗi lần cập nhật tham số."
 },
 "97": {
  "p": "In a recurrent neural network (RNN), par",
  "e": "Chia sẻ tham số giữa các time step giúp số tham số không tăng theo độ dài chuỗi, làm giảm độ phức tạp mô hình; mô hình học cùng một quy luật áp dụng ở mọi vị trí nên tổng quát hóa tốt hơn; và cùng một bộ trọng số có thể áp dụng lặp lại cho chuỗi đầu vào có độ dài bất kỳ. Theo ngân hàng đề, cải thiện hiệu quả huấn luyện không phải mục đích của việc chia sẻ tham số: RNN vẫn phải tính tuần tự theo thời gian và BPTT vẫn tốn kém."
 },
 "98": {
  "p": "During neural network training, overfitt",
  "e": "Overfitting là khi mô hình học quá khớp dữ liệu huấn luyện, kể cả nhiễu, nên đạt kết quả tốt trên training data nhưng tổng quát hóa kém, cho kết quả kém trên test data. Phát biểu đúng định nghĩa."
 },
 "99": {
  "p": "Logistic regression is an extension of l",
  "e": "Logistic regression mở rộng linear regression bằng cách đưa đầu ra tuyến tính qua hàm sigmoid để biến thành xác suất, dùng cho bài toán phân loại, trong khi linear regression dự đoán giá trị liên tục. Khác biệt cốt lõi là hàm sigmoid và loại bài toán; loss function khác nhau (cross-entropy so với MSE) chỉ là hệ quả, nên phát biểu cho rằng khác biệt nằm ở loss function là sai."
 },
 "100": {
  "p": "With two given binary inputs, an exclusi",
  "e": "XOR là bài toán không phân tách tuyến tính: không có đường thẳng nào tách được các điểm (0,0),(1,1) có đầu ra 0 khỏi (0,1),(1,0) có đầu ra 1. Perceptron một lớp chỉ tạo được biên quyết định tuyến tính nên không giải được XOR; cần perceptron nhiều lớp (MLP) có lớp ẩn và activation phi tuyến. Phát biểu sai."
 },
 "101": {
  "p": "Machine learning approaches are classifi",
  "e": "Bốn loại supervised, unsupervised, semi-supervised và reinforcement learning được phân theo cách dữ liệu được gán nhãn/phản hồi: có nhãn đầy đủ, không nhãn, một phần có nhãn, hoặc không có nhãn mà nhận reward từ môi trường. Loại hàm mục tiêu, độ phức tạp mô hình hay nhu cầu tài nguyên tính toán không phải tiêu chí của cách phân loại này."
 },
 "102": {
  "p": "Which of the following statements are tr",
  "e": "MindSpore là framework deep learning mã nguồn mở do Huawei phát triển, có automatic differentiation giúp tính gradient tự động, và hướng tới phát triển AI mọi kịch bản với sự phối hợp device-edge-cloud. Câu nói MindSpore chỉ hỗ trợ CPU, GPU mà không hỗ trợ Ascend là sai: Ascend chính là phần cứng được MindSpore tối ưu chủ đạo."
 },
 "103": {
  "p": "Which of the following statements are tr",
  "e": "Giải pháp foundation model trên Ascend dựa trên bộ xử lý Ascend do Huawei phát triển, hỗ trợ huấn luyện và suy luận nhiều loại mô hình AI, và tối ưu đồng thời phần mềm (CANN, MindSpore…) lẫn phần cứng để khai thác hiệu quả sức mạnh tính toán. Câu nói chỉ huấn luyện, triển khai được trên Huawei Cloud là sai, vì giải pháp này cũng triển khai được on-premises, ví dụ trên cụm máy chủ Atlas."
 },
 "104": {
  "p": "The main purpose of adding an activation",
  "e": "Nếu không có activation function, nhiều lớp tuyến tính chồng lên nhau vẫn tương đương một phép biến đổi tuyến tính duy nhất. Activation function phi tuyến (ReLU, sigmoid, tanh…) giúp mạng biểu diễn được các quan hệ phi tuyến phức tạp. Phát biểu đúng."
 },
 "105": {
  "p": "Huawei Cloud's ModelArts is a platform f",
  "e": "ModelArts là nền tảng phát triển AI một cửa của Huawei Cloud, bao phủ toàn bộ vòng đời: xử lý và gán nhãn dữ liệu, phát triển, huấn luyện, quản lý và triển khai mô hình (cloud, edge, device). Phát biểu đúng."
 },
 "106": {
  "p": "With ModelArts, you can quickly build mo",
  "e": "Theo tài liệu Huawei, ModelArts cung cấp AutoML (ExeML) cho phép người dùng không cần viết code hay có nhiều kinh nghiệm vẫn xây dựng mô hình nhanh: chỉ cần tải dữ liệu, gán nhãn và thao tác trên giao diện, hệ thống tự huấn luyện và tối ưu. Phát biểu đúng."
 },
 "107": {
  "p": "The confusion matrix is an M x M table. ",
  "e": "Confusion matrix có hàng là lớp thực tế và cột là lớp dự đoán (hoặc ngược lại), nên với bài toán M lớp thì ma trận có kích thước M x M. Ví dụ phân loại nhị phân cho ma trận 2 x 2 gồm TP, FP, FN, TN. M không liên quan đến số mẫu, số chiều đặc trưng hay độ phức tạp mô hình."
 },
 "108": {
  "p": "Which of the following statements about ",
  "e": "Stochastic gradient descent (SGD) dùng một mẫu mỗi lần để tính gradient; batch gradient descent dùng toàn bộ dataset ở mỗi vòng lặp; gradient descent dùng để tối thiểu hóa loss function. Câu nói gradient descent luôn tìm được điểm tốt nhất là sai: với hàm không lồi nó có thể dừng ở cực tiểu cục bộ hoặc điểm yên ngựa (saddle point)."
 },
 "109": {
  "p": "In a deep learning neural network, which",
  "e": "Khi thiết kế activation function cần cân nhắc cả bốn yếu tố: hiệu quả tính toán (gọi rất nhiều lần), hiện tượng bão hòa (saturation) gây vanishing gradient như ở sigmoid/tanh, đạo hàm phải tính được để backpropagation hoạt động, và khả năng phi tuyến để mạng biểu diễn được hàm phức tạp."
 },
 "110": {
  "p": "Which of the following functions in Kera",
  "e": "Trong Keras, lớp dropout được tạo bằng tf.keras.layers.Dropout(rate), lớp này ngẫu nhiên đặt một tỉ lệ neuron về 0 khi huấn luyện để giảm overfitting. DropoutFunction(), DropoutLayer() và DropoutLayered() không tồn tại trong Keras API."
 },
 "111": {
  "p": "In OSPF Link State Advertisements (LSAs)",
  "e": "AS-external-LSA (Type 5) do ASBR tạo ra để quảng bá các route tới đích ngoài AS (route import từ bên ngoài). ASBR-Summary-LSA (Type 4) do ABR tạo để mô tả đường tới ASBR. Network-LSA (Type 2) do DR tạo để mô tả mạng multi-access. Network-Summary-LSA (Type 3) do ABR tạo để quảng bá route giữa các area."
 },
 "112": {
  "p": "A QinQ interface can add double VLAN tag",
  "e": "Mỗi VLAN tag có VLAN ID 12 bit nên có khoảng 4K (4096, dùng được 4094) VLAN. QinQ xếp chồng hai tag (outer và inner), mỗi giá trị tag ngoài kết hợp được với mọi giá trị tag trong, nên số tổ hợp là phép nhân: khoảng 4K x 4K, không phải phép cộng."
 },
 "113": {
  "p": "Which of the following commands can be u",
  "e": "Trên VRP, kiểu đóng gói lớp liên kết dữ liệu của interface serial được cấu hình bằng lệnh link-protocol hdlc trong interface view (tương tự link-protocol ppp). “encapsulation hdlc” là cú pháp kiểu Cisco IOS; port link-type dùng để đặt kiểu cổng access/trunk/hybrid trên switch; network-type thuộc cấu hình OSPF."
 },
 "114": {
  "p": "If IPv6 is deployed on a company's new n",
  "e": "OSPFv3 hỗ trợ xác thực bằng authentication trailer với thuật toán HMAC-SHA256 (RFC 7166), đây là cách tăng cường bảo mật định tuyến cho mạng IPv6. OSPFv3 không dùng MD5 như OSPFv2, và MD5 cũng đã yếu. RIPng không có cơ chế xác thực HMAC-SHA256 riêng mà dựa vào IPsec. Theo ngân hàng đề, “BGP over IPsec” không phải phương án mong đợi: xác thực BGP thường cấu hình bằng MD5, keychain hoặc TCP-AO."
 },
 "115": {
  "p": "Which of the following statements are fa",
  "e": "Hai phát biểu sai: OSPF dùng thuật toán link-state (SPF/Dijkstra) chứ không phải distance-vector như RIP; OSPF là giao thức định tuyến hoạt động ở tầng mạng (gói OSPF đóng gói trực tiếp trong IP, protocol number 89), không phải tầng liên kết dữ liệu. Hai ý còn lại đúng: OSPF hỗ trợ equal-cost routes (ECMP) và là interior gateway protocol (IGP)."
 },
 "116": {
  "p": "Which of the following routing protocols",
  "e": "OSPF và IS-IS là giao thức link-state: mỗi router thu thập trạng thái liên kết (LSA/LSP) để xây dựng cơ sở dữ liệu topology rồi chạy SPF. RIP là distance-vector (metric là hop count). BGP là path-vector, giao thức định tuyến giữa các AS."
 },
 "117": {
  "p": "An IPv6 packet consists of three parts: ",
  "e": "Gói IPv6 gồm IPv6 basic header (cố định 40 byte), các extension header tùy chọn và upper-layer PDU (TCP, UDP, ICMPv6…). Extension header được nối với nhau qua trường Next Header, nên một gói có thể không có, có một hoặc có nhiều extension header. Phát biểu đúng."
 },
 "118": {
  "p": "In STP, a blocked interface does not lis",
  "e": "Trong STP, cổng ở trạng thái Blocking không chuyển tiếp dữ liệu người dùng và không gửi BPDU, nhưng vẫn nhận và lắng nghe BPDU để phát hiện thay đổi topology và chuyển trạng thái khi cần. Câu nói cổng bị block không lắng nghe BPDU là sai."
 },
 "119": {
  "p": "Which of the following protocols is used",
  "e": "L2TP đóng gói các khung PPP và truyền cả control message lẫn data message trên UDP, cổng 1701. L2TP không chạy trên TCP; IP chỉ là tầng mạng bên dưới UDP; PPPoE là giao thức truy cập khác, không phải giao thức mang tunnel L2TP."
 },
 "120": {
  "p": "Which of the following protocols is used",
  "e": "SNMP (Simple Network Management Protocol) là giao thức để NMS (network management server) quản lý NE: đọc và đặt cấu hình, thu thập thông tin trạng thái, nhận trap/cảnh báo. TCP chỉ là giao thức tầng vận chuyển (SNMP thường dùng UDP); LLDP dùng để phát hiện thiết bị láng giềng ở lớp 2; DCN là mạng truyền thông dữ liệu phục vụ quản lý, không phải giao thức quản lý."
 },
 "121": {
  "p": "Which of the following is the first pack",
  "e": "Giai đoạn Discovery của PPPoE gồm 4 gói theo thứ tự: PADI → PADO → PADR → PADS. Client gửi PADI (PPPoE Active Discovery Initiation) dạng broadcast để tìm Access Concentrator, nên PADI là gói đầu tiên. PADO là phản hồi của server, PADR là yêu cầu của client gửi tới server đã chọn, PADS là xác nhận của server kèm Session ID, nên đều đến sau."
 },
 "122": {
  "p": "When you view configurations, if there a",
  "e": "Khi output dài hơn một màn hình, VRP hiển thị dấu nhắc ---- More ----. Nhấn Space để hiện màn hình tiếp theo, còn Enter chỉ hiện thêm một dòng. Ctrl+C dừng việc hiển thị và quay về dấu nhắc lệnh, Tab dùng để tự hoàn thành từ khóa lệnh."
 },
 "123": {
  "p": "The default VLAN of a switch port is als",
  "e": "Mỗi cổng Layer 2 đều có đúng một default VLAN (PVID). Cổng access chỉ thuộc một VLAN và VLAN đó cũng là PVID. Cổng trunk cho phép nhiều VLAN đi qua nhưng vẫn chỉ có một PVID. Ý “hybrid có thể cấu hình nhiều default VLAN” sai: hybrid cũng cho phép nhiều VLAN nhưng chỉ có một PVID duy nhất."
 },
 "124": {
  "p": "Which of the following statements are tr",
  "e": "Gratuitous ARP là ARP Request mà thiết bị gửi để hỏi chính IP của mình (Target IP = Sender IP), dùng để phát hiện trùng IP hoặc cập nhật bảng ARP của thiết bị khác. Địa chỉ IP trong gói là IP unicast của chính nó, chỉ MAC đích là broadcast. Vì vậy ý “dùng IP broadcast” sai. ARP Reply được gửi unicast thẳng tới bên đã hỏi (bên này đã biết MAC của nó), nên ý “ARP Reply là broadcast” sai."
 },
 "125": {
  "p": "Which of the following types of networks",
  "e": "DR/BDR chỉ được bầu trên mạng đa truy nhập (multi-access) để giảm số adjacency và lượng LSA trao đổi, tức là kiểu Broadcast (như Ethernet) và NBMA (như Frame Relay). P2P chỉ có hai router nên không cần DR. P2MP được OSPF coi như tập hợp các liên kết điểm-điểm nên cũng không bầu DR/BDR."
 },
 "126": {
  "p": "Planning networking services is a comple",
  "e": "Khi quy hoạch dịch vụ mạng cần nắm lưu lượng mạng (network traffic) và mô hình luồng dữ liệu, yêu cầu băng thông (bandwidth) của từng ứng dụng, thông lượng (throughput) thực tế cần đạt và độ trễ mạng (latency), nhất là với ứng dụng thời gian thực như thoại, video. Bốn yếu tố này đều ảnh hưởng tới thiết kế topo, dung lượng đường truyền và QoS, nên đều phải xem xét."
 },
 "127": {
  "p": "OSPF uses the shortest path tree (SPT) a",
  "e": "Phát biểu đúng. OSPF là giao thức link-state: mỗi router trong area có cùng LSDB và tự chạy thuật toán SPF (Dijkstra) để dựng cây đường đi ngắn nhất với chính nó làm gốc. Vì kết quả là một cây nên không có vòng, và các tuyến tính được trong area không bị loop."
 },
 "128": {
  "p": "The MAC address table of a switch is aut",
  "e": "Phát biểu sai. Switch học địa chỉ MAC nguồn (source MAC) của frame nhận được và ghi nó cùng cổng nhận vào bảng MAC. Địa chỉ MAC đích chỉ dùng để tra bảng và quyết định chuyển frame ra cổng nào, hoặc flood nếu chưa có trong bảng."
 },
 "129": {
  "p": "Which of the following subnet masks can ",
  "e": "Mạng lớp C có mask mặc định /24 với 8 bit host.\nCần 31 subnet → mượn n bit với 2^n ≥ 31 → n = 5 (32 subnet).\nMask mới: /24 + 5 = /29 = 255.255.255.248, mỗi subnet còn 3 bit host = 6 host dùng được.\n255.255.255.224 (/27) và 255.255.255.240 (/28) chỉ tạo được 8 và 16 subnet, không đủ. 255.255.255.252 (/30) tạo 64 subnet nhưng mượn thừa bit, mỗi subnet chỉ còn 2 host. Mask mượn đúng số bit cần thiết là /29."
 },
 "130": {
  "p": "Which of the following statements is tru",
  "e": "Ở full-duplex, thiết bị gửi và nhận dữ liệu đồng thời (mỗi chiều dùng kênh riêng, không có xung đột). Hai chế độ không thể “kết hợp” trên một liên kết: hai đầu phải cùng chế độ, nếu lệch (duplex mismatch) sẽ gây lỗi và mất gói. Duplex không quyết định tốc độ truyền, cùng một tốc độ có thể chạy half hoặc full. Cổng switch Huawei mặc định dùng auto-negotiation, không cố định ở half-duplex."
 },
 "131": {
  "p": "In the GRE tunnel interface view, which ",
  "e": "Trong tunnel interface của GRE, source là địa chỉ IP (hoặc interface) ngoài public của đầu local, còn destination phải là IP của interface ngoài (outbound) của router đầu xa. Gói gốc được đóng gói GRE rồi thêm IP header mới với đích là IP outbound của đầu xa để đi qua mạng trung gian. IP của tunnel interface (local hay remote) chỉ là địa chỉ logic bên trong đường hầm, không dùng làm destination."
 },
 "132": {
  "p": "On a Huawei router, one ACL can be confi",
  "e": "ACL 2001 là basic ACL (2000–2999), chỉ lọc theo IP nguồn với cú pháp: rule [rule-id] {permit | deny} [source {địa-chỉ wildcard | any}]. “rule deny ip 2.2.2.0 0.0.0.255” và “rule 10 permit ip 3.3.3.0 0.0.0.255” không hợp lệ vì basic ACL không có tham số giao thức “ip” (đó là cú pháp của advanced ACL). “rule 5 permit 1.1.1.0 0.0.0.255” không hợp lệ vì thiếu từ khóa source. “rule permit source any” hợp lệ: rule-id có thể bỏ qua để hệ thống tự đánh số."
 },
 "133": {
  "p": "Which of the following statements are fa",
  "e": "Câu hỏi tìm phát biểu sai. “Các router trong cùng area phải có cùng router ID” sai: router ID phải duy nhất cho mỗi router trong miền OSPF. “Router ID phải cấu hình thủ công” sai: nếu không cấu hình, router tự chọn (thường là IP lớn nhất của loopback hoặc interface). “Router ID phải là IP của một interface” sai: router ID chỉ là số 32 bit viết dạng IPv4, có thể đặt giá trị bất kỳ. Phát biểu “router phải có router ID mới chạy được OSPF” là đúng."
 },
 "134": {
  "p": "If the outbound interface is specified w",
  "e": "Phát biểu đúng. Trên interface point-to-point (như Serial chạy PPP), đầu bên kia của liên kết chỉ có một thiết bị, nên chỉ cần chỉ định outbound interface là router biết gửi gói đi đâu. Trên interface broadcast như Ethernet thì phải chỉ định next-hop, vì có thể có nhiều thiết bị trên cùng segment."
 },
 "135": {
  "p": "The router with the IS-IS interface prio",
  "e": "Phát biểu sai. Khác với OSPF (priority 0 không được bầu DR/BDR), trong IS-IS router có DIS priority bằng 0 vẫn tham gia bầu DIS, chỉ là có mức ưu tiên thấp nhất. DIS được chọn theo priority cao nhất, nếu bằng nhau thì so MAC address lớn hơn."
 },
 "136": {
  "p": "In link aggregation in LACP mode, device",
  "e": "LACPDU mang các tham số để hai đầu thống nhất interface nào được chọn làm active: system (device) priority, system MAC address, interface (port) priority, port number và key. “Interface cable” (loại cáp nối interface) là thông tin vật lý, không có trong LACPDU và không được thương lượng."
 },
 "137": {
  "p": "After PPP LCP negotiation is complete, a",
  "e": "PPP hỗ trợ hai chế độ xác thực sau giai đoạn LCP: PAP (two-way handshake, gửi username/password dạng rõ) và CHAP (three-way handshake, dùng challenge và giá trị băm nên không truyền mật khẩu). MD5 chỉ là thuật toán băm mà CHAP dùng bên trong, không phải một chế độ xác thực PPP. “DAP” không phải chế độ xác thực của PPP."
 },
 "138": {
  "p": "In the distributed Layer 3 VXLAN gateway",
  "e": "Trong mô hình distributed gateway của VXLAN, Layer 3 gateway được đặt trên các leaf node (làm VTEP), nên lưu lượng định tuyến giữa các subnet được xử lý ngay tại leaf gần máy chủ. Spine chỉ chuyển tiếp gói IP của underlay, không cần nhận biết VXLAN. PE và P là thiết bị của mạng MPLS/WAN, không phải VXLAN gateway trong data center."
 },
 "139": {
  "p": "In the physical networking of a data cen",
  "e": "Trong mạng DC, firewall có thể gắn off-path (side-mounted) vào thiết bị gateway, đặt in-path giữa gateway và PE (lối ra mạng ngoài) để bảo vệ lưu lượng north-south, hoặc nối vào service leaf, nơi tập trung các dịch vụ L4–L7. Không đặt firewall in-path giữa spine và leaf: đó là fabric underlay tốc độ cao, nhiều đường ECMP, chèn firewall vào sẽ thành nút cổ chai và làm hỏng kiến trúc spine-leaf."
 },
 "140": {
  "p": "After an SDN controller is deployed in a",
  "e": "Phát biểu sai. SNMP chủ yếu dùng để giám sát và thu thập thông tin thiết bị, không phải cơ chế để controller tự động dựng underlay. Controller SDN trong DC tự động hóa underlay nhờ ZTP và cấu hình thiết bị qua giao thức như NETCONF."
 },
 "141": {
  "p": "Which of the following statements is fal",
  "e": "Câu hỏi tìm phát biểu sai. “Outer IP header chỉ hỗ trợ IPv4” sai: VXLAN là đóng gói MAC-in-UDP chạy trên mạng IP, và outer header có thể là IPv4 hoặc IPv6 (VXLAN over IPv6). Các phát biểu còn lại đúng: outer IP đích là IP của VTEP đầu xa của tunnel, VNI dài 24 bit để định danh VXLAN segment, và cổng UDP đích chuẩn là 4789."
 },
 "142": {
  "p": "On a data center network, which of the f",
  "e": "Service leaf là leaf dùng để nối các thiết bị dịch vụ L4–L7 như firewall, load balancer. Border leaf nối DC với mạng bên ngoài (WAN, Internet, PE). Server leaf nối các máy chủ. “Security leaf” không phải vai trò chuẩn trong kiến trúc DC."
 },
 "143": {
  "p": "Which of the following is the outer IP a",
  "e": "Khi đóng gói VXLAN, frame gốc được bọc trong VXLAN header, UDP header và outer IP header. Outer IP nguồn và đích là địa chỉ VTEP IP của hai đầu tunnel. LSR ID là định danh trong MPLS, Router ID là định danh của giao thức định tuyến, NE IP là địa chỉ quản lý thiết bị. Không cái nào được dùng làm outer IP của VXLAN."
 },
 "144": {
  "p": "Which of the following are functions of ",
  "e": "EVPN Type 1 (Ethernet Auto-Discovery route) phục vụ multi-homing: bản per-ES hỗ trợ fast convergence (mass withdraw khi một link của ES hỏng) và mang ESI label cho split horizon, chống gửi BUM ngược về cùng ES. Bản per-EVI hỗ trợ aliasing, giúp chia tải tới các PE cùng nối một ES. DF election không do Type 1 đảm nhiệm mà dựa vào Type 4 (Ethernet Segment route)."
 },
 "145": {
  "p": "VXLAN introduces a user identifier simil",
  "e": "VNI dài 24 bit, cho tối đa 2^24 ≈ 16 triệu segment, khắc phục giới hạn của VLAN ID 12 bit (4096 VLAN, thực tế dùng được 4094). Đây là lý do VXLAN phù hợp với DC đa thuê bao quy mô lớn."
 },
 "146": {
  "p": "During an AC upgrade on an enterprise's ",
  "e": "FTP truyền cả dữ liệu lẫn mật khẩu dạng rõ, nên cả hai cách dùng FTP đều kém an toàn. SFTP chạy trên SSH nên mã hóa và xác thực phiên truyền. Theo ngân hàng đề, cách an toàn nhất là để AC làm SFTP server: quản trị viên dùng SFTP client trên máy tính đẩy file nâng cấp lên AC qua kênh mã hóa, không cần dựng thêm server bên ngoài."
 },
 "147": {
  "p": "On which layer are WLAN APs typically de",
  "e": "AP là thiết bị cho người dùng không dây kết nối vào mạng, nên thuộc lớp truy nhập (access layer), tương tự access switch với người dùng có dây. Lớp aggregation và core lo gom và chuyển tiếp lưu lượng tốc độ cao (AC thường đặt ở lớp aggregation hoặc core). “Transport layer” là tầng 4 của mô hình OSI, không phải một lớp trong mô hình mạng phân cấp."
 },
 "148": {
  "p": "Which of the following methods cannot im",
  "e": "Giảm công suất phát làm tín hiệu yếu đi, nên đây là cách không cải thiện được cường độ tín hiệu. Ba cách còn lại đều có thể tăng cường độ tín hiệu tại vùng cần phủ: điều chỉnh vị trí AP (gần người dùng hơn, ít vật cản hơn), điều chỉnh góc anten để hướng búp sóng vào vùng phủ, và tăng công suất phát."
 },
 "149": {
  "p": "Which of the following statements are tr",
  "e": "Theo tài liệu Huawei, MP (Mesh Point) là nút hỗ trợ mesh, có thể tự phát hiện topology, tự tìm route, chuyển tiếp gói dữ liệu, và có thể cung cấp đồng thời dịch vụ mesh và dịch vụ truy nhập cho người dùng. Chức năng Portal, cho các nút mesh nội bộ đi ra mạng ngoài, thuộc về MPP (Mesh Portal Point), không phải MP. MP là viết tắt của Mesh Point, không phải mesh gateway."
 },
 "150": {
  "p": "On a WLAN with flooding attack detection",
  "e": "Flood attack là việc một STA gửi lượng lớn frame cùng loại trong thời gian ngắn làm AP quá tải. Theo tài liệu Huawei, AP phát hiện flooding bằng cách theo dõi lưu lượng (tốc độ gói) từ mỗi STA: vượt ngưỡng thì coi là tấn công, báo cảnh báo và có thể đưa STA vào dynamic blacklist. Tần suất associate/disassociate hay số STA đồng thời, số STA đã kết nối không phải tiêu chí phát hiện flood."
 },
 "151": {
  "p": "Packets on a WLAN include management pac",
  "e": "Không nên dùng VLAN 1 làm management VLAN hay service VLAN, vì đây là VLAN mặc định của mọi cổng, dễ bị broadcast và gây rủi ro bảo mật. Ở tunnel forwarding, frame của người dùng được bọc trong CAPWAP gửi về AC. Nếu management VLAN trùng service VLAN, cùng một MAC sẽ được học trên các cổng khác nhau, gây MAC flapping và lỗi chuyển tiếp, nên hai VLAN bắt buộc phải khác nhau. Ở direct forwarding, khuyến nghị dùng hai VLAN khác nhau chứ không phải dùng chung, và cũng không ở mức “bắt buộc”, nên cả hai ý về direct forwarding đều sai."
 },
 "152": {
  "p": "In a dual-link HSB scenario, an AP simul",
  "e": "Phát biểu đúng. Trong dual-link HSB, AP thiết lập CAPWAP tunnel với cả AC active và AC standby cùng lúc: tunnel tới AC active làm link chính, tunnel tới AC standby làm link dự phòng. Khi AC active hỏng, AP chuyển sang link dự phòng đã sẵn có, không phải dò tìm và kết nối lại AC từ đầu, nên thời gian gián đoạn ngắn."
 },
 "153": {
  "p": "WLAN roaming allows a STA to move betwee",
  "e": "Phát biểu đúng. Để STA roaming liền mạch mà vẫn giữ IP, hai AP phải thuộc cùng một ESS: phát cùng SSID và dùng cùng security policy (cùng kiểu xác thực, mã hóa, khóa). Nếu khác SSID hoặc khác chính sách bảo mật, STA phải kết nối lại như vào một mạng mới, không còn là roaming."
 },
 "154": {
  "p": "If an AP fails to go online due to a ver",
  "e": "Lệnh display ap all trên AC liệt kê mọi AP cùng trạng thái của chúng. Khi AP không lên được vì phiên bản không khớp với AC, cột trạng thái sẽ cho thấy lỗi version mismatch, từ đó xác định được nguyên nhân. display current-configuration chỉ hiển thị cấu hình hiện tại, display ap global configuration hiển thị cấu hình chung cho AP, cả hai không cho biết trạng thái online của từng AP. Lệnh display ac all không phải lệnh dùng để xem trạng thái AP."
 },
 "155": {
  "p": "Which of the following methods are suppo",
  "e": "AP có thể tìm AC theo nhiều cách: cấu hình tĩnh (thủ công) danh sách IP của AC trên AP, gửi Discovery Request dạng broadcast trong cùng mạng Layer 2, nhận địa chỉ AC từ DHCP server (qua Option 43), hoặc phân giải tên miền của AC qua DNS server. Cả bốn cách đều được hỗ trợ."
 },
 "156": {
  "p": "On a WLAN, weak IV attack detection does",
  "e": "Phát biểu đúng. Theo tài liệu Huawei, khi phát hiện gói WEP dùng IV yếu (weak IV), AP chỉ ghi nhận và báo cảnh báo để quản trị viên áp dụng biện pháp bảo mật khác. Chức năng này hoạt động độc lập, không cần bật dynamic blacklist. Dynamic blacklist chỉ gắn với các kiểu phát hiện như flood attack hay brute-force dò khóa, khi đó STA tấn công bị đưa vào danh sách đen."
 },
 "157": {
  "p": "Which of the following are principles fo",
  "e": "Nguyên tắc triển khai AP gồm: giảm số vật cản mà tín hiệu phải xuyên qua (tường, kim loại làm suy hao mạnh), đặt mặt trước của AP (mặt phát sóng chính) hướng về vùng cần phủ, và đặt AP xa nguồn nhiễu như lò vi sóng hay thiết bị phát sóng khác. Đặt AP ở chỗ khuất không phải nguyên tắc, vì chỗ khuất thường bị che chắn làm tín hiệu suy hao."
 },
 "158": {
  "p": "Which of the following modules is not in",
  "e": "Theo tài liệu Huawei, giải pháp anti-DDoS gồm ba thành phần: detecting center (phát hiện lưu lượng bất thường), cleaning center (chuyển hướng và làm sạch lưu lượng tấn công rồi trả lưu lượng sạch về) và management center (quản lý tập trung, cấu hình chính sách, báo cáo). “Collector” không phải một module của giải pháp này."
 },
 "159": {
  "p": "Which of the following route injection m",
  "e": "Theo ngân hàng đề, SecoManager (security controller của Huawei) hỗ trợ ba chế độ route injection: PBR injection, OPR injection và blackhole route injection. Ý chung là controller đẩy route hoặc chính sách xuống thiết bị mạng để điều khiển luồng lưu lượng: PBR injection dùng policy-based routing để chuyển hướng lưu lượng khớp điều kiện (ví dụ tới thiết bị bảo mật), còn blackhole route injection cài route trỏ tới null để loại bỏ lưu lượng của nguồn hoặc đích độc hại. Layer 2 injection không nằm trong danh sách chế độ route injection mà ngân hàng đề gán cho SecoManager. Chi tiết từng chế độ phụ thuộc phiên bản sản phẩm, cần đối chiếu tài liệu SecoManager chính thức."
 },
 "160": {
  "p": "Which of the following are typical gatew",
  "e": "Gateway antivirus phải lấy được nội dung thật của file trước khi so với signature. Vì vậy các kỹ thuật điển hình gồm: decompression (giải nén file nén nhiều lớp như zip, rar), file identification (nhận diện đúng loại file theo nội dung, không chỉ theo phần mở rộng) và unpacking (gỡ lớp vỏ packer mà mã độc dùng để che giấu). Theo tài liệu Huawei, decryption (như giải mã SSL) là tính năng riêng, không được xếp vào các kỹ thuật antivirus điển hình này."
 },
 "161": {
  "p": "Which of the following attacks can WAF d",
  "e": "WAF bảo vệ ứng dụng web ở tầng ứng dụng (HTTP/HTTPS), nên chặn được SQL injection, XSS và CC attack (Challenge Collapsar, dạng HTTP flood gửi dồn dập request hợp lệ vào trang web). DDoS nói chung, đặc biệt các dạng tấn công băng thông ở tầng mạng và giao vận (SYN flood, UDP flood), làm nghẽn đường truyền trước khi tới WAF, nên cần giải pháp anti-DDoS chuyên dụng."
 },
 "162": {
  "p": "ESP provides only authentication but not",
  "e": "Phát biểu sai vì đã đảo ngược vai trò. ESP (Encapsulating Security Payload) cung cấp cả mã hóa và xác thực (toàn vẹn, nguồn gốc dữ liệu). AH (Authentication Header) chỉ cung cấp xác thực và toàn vẹn, không mã hóa dữ liệu."
 },
 "163": {
  "p": "When packets pass through a firewall for",
  "e": "Với gói đầu tiên của một luồng, firewall làm destination NAT trước (như NAT server), để biết địa chỉ đích thật rồi mới tra routing table tìm outbound interface và security zone. Sau khi kiểm tra security policy thì làm source NAT. IPsec được xử lý cuối cùng vì phải mã hóa và đóng gói gói tin ở dạng sau NAT. Các thứ tự khác đặt routing trước destination NAT, hoặc IPsec trước source NAT, nên không đúng."
 },
 "164": {
  "p": "In transparent mode, a firewall forwards",
  "e": "Phát biểu đúng. Ở transparent mode, các interface của firewall làm việc ở Layer 2 (không có IP), firewall hoạt động như một switch: học MAC, tra bảng MAC để chuyển tiếp frame và vẫn áp dụng security policy. Nhờ vậy có thể chèn firewall vào mạng mà không phải đổi địa chỉ IP."
 },
 "165": {
  "p": "Which of the following VPN access modes ",
  "e": "Nhân viên đi công tác cần VPN truy nhập từ xa (remote access) do client khởi tạo. L2TP VPN cho phép client quay số tạo tunnel về LNS của doanh nghiệp. L2TP over IPsec bổ sung mã hóa IPsec cho L2TP. SSL VPN chỉ cần trình duyệt hoặc client SSL. GRE VPN là đường hầm site-to-site cấu hình tĩnh giữa hai gateway, không có cơ chế xác thực người dùng hay mã hóa, nên không dùng cho người dùng di động."
 },
 "166": {
  "p": "Which of the following actions are inclu",
  "e": "Quy trình SQL injection cơ bản gồm: kiểm tra xem có lỗ hổng injection hay không (thử chèn ký tự, biểu thức vào tham số), xác định loại cơ sở dữ liệu để dùng cú pháp phù hợp, lấy hoặc dump dữ liệu (bảng, cột, tài khoản), và nâng quyền để kiểm soát sâu hơn hệ thống. Cả bốn bước đều thuộc quy trình."
 },
 "167": {
  "p": "WAF networking modes include the transpa",
  "e": "Phát biểu đúng. Ở transparent proxy mode, WAF đặt in-path, trong suốt với client và server, không cần đổi cấu hình mạng. Ở reverse proxy mode, client truy cập địa chỉ của WAF, WAF thay mặt chuyển request tới web server thật nên ẩn được server phía sau. Cả hai đều là chế độ triển khai của WAF."
 },
 "168": {
  "p": "AAA is a network security management mec",
  "e": "AAA gồm Authentication (xác thực: người dùng là ai), Authorization (cấp quyền: được làm gì) và Accounting (tính cước, ghi nhận: đã làm gì, dùng bao nhiêu tài nguyên). “Access” không phải một chữ A trong AAA."
 },
 "169": {
  "p": "Which of the following is not a feature ",
  "e": "Câu hỏi tìm điều không phải đặc điểm của Elasticsearch. Elasticsearch tự động phát hiện lỗi như hỏng phần cứng hay phân vùng mạng và tự cân bằng, sao chép lại shard để giữ cluster an toàn, sẵn sàng. Vì vậy ý “không thể tự động phát hiện lỗi” là sai. Các đặc điểm còn lại đều đúng: mở rộng ngang lên hàng trăm, hàng nghìn server; tìm kiếm gần thời gian thực dựa trên inverted index; và sắp xếp kết quả theo độ liên quan."
 },
 "170": {
  "p": "For late events in Flink, windows are cl",
  "e": "Flink có ba cách xử lý sự kiện đến muộn (late event): bỏ qua, coi như lỗi (mặc định); thu riêng qua side output để xử lý sau; hoặc dùng allowed lateness để kích hoạt lại window và tính lại nhằm cập nhật, sửa kết quả. Kích hoạt lại window và tính lại nhưng không sửa kết quả thì vô nghĩa, nên đây không phải một cách xử lý."
 },
 "171": {
  "p": "Which of the following statements are tr",
  "e": "Hàm tạm (temporary function) chỉ tồn tại trong session hiện tại, phải tạo lại sau khi session khởi động lại. Hàm vĩnh viễn (permanent function) được lưu trong metastore nên dùng được ở nhiều session. UDF thông thường nhận một dòng và trả một dòng. Ý về UDTF sai: UDTF nhận một dòng và sinh ra nhiều dòng; loại nhận nhiều dòng và trả một dòng là UDAF (hàm tổng hợp)."
 },
 "172": {
  "p": "Which of the following Spark operators t",
  "e": "reduceByKey phải gom mọi bản ghi cùng key từ các partition khác nhau về một chỗ để gộp, nên tạo wide dependency và kích hoạt shuffle. map và sample là transformation narrow dependency, xử lý trong từng partition. foreach là action chạy trên từng phần tử, không phân phối lại dữ liệu."
 },
 "173": {
  "p": "In Kafka, which of the following compone",
  "e": "Trong Kafka, Producer là thành phần ghi (publish) message vào topic trên Broker. Consumer đọc message từ Broker. Broker là máy chủ lưu và phục vụ message, không phải bên phát message vào chính nó. Partition là đơn vị phân mảnh của topic, không phải một thành phần gửi dữ liệu."
 },
 "174": {
  "p": "Which of the following statements are tr",
  "e": "Bounded stream có điểm bắt đầu và kết thúc xác định, nên có thể đọc hết dữ liệu rồi mới tính. Vì đã có toàn bộ dữ liệu, có thể sắp xếp lại nên không cần sự kiện đến theo thứ tự. Xử lý bounded stream thường được gọi là batch processing (xử lý theo lô), còn stream processing là xử lý unbounded stream, nên ý gọi nó là stream processing sai."
 },
 "175": {
  "p": "The default block size in HDFS for Hadoo",
  "e": "Phát biểu sai vì số liệu không đúng. Block size mặc định của HDFS trong Hadoop 2.x là 128 MB (Hadoop 1.x là 64 MB), không phải 256 MB. Các lợi ích được nêu (lưu được file lớn, đơn giản hóa thiết kế, thuận tiện sao lưu bằng replica theo block) là đúng, nhưng sai con số nên cả phát biểu sai."
 },
 "176": {
  "p": "Flink programs consist of three parts: S",
  "e": "Phát biểu sai. Trong chương trình Flink, Source đọc dữ liệu từ nguồn như HDFS, Kafka, file text. Transformation biến đổi dữ liệu. Sink ghi kết quả ra đích (file, Kafka, cơ sở dữ liệu…). Phát biểu đã gán nhầm việc đọc dữ liệu cho Sink."
 },
 "177": {
  "p": "Which of the following components is not",
  "e": "Ba thành phần cốt lõi của Hadoop là HDFS (lưu trữ phân tán), YARN (quản lý tài nguyên, lập lịch) và MapReduce (mô hình tính toán phân tán). Kubernetes là nền tảng điều phối container do Google khởi xướng, là dự án độc lập, không thuộc Hadoop."
 },
 "178": {
  "p": "ClickHouse is an open-source OLAP databa",
  "e": "Phát biểu đúng. ClickHouse là hệ quản trị cơ sở dữ liệu dạng cột (column-oriented) dành cho OLAP, do Yandex (Nga) phát triển rồi mở mã nguồn. Nó tối ưu cho truy vấn phân tích tổng hợp trên khối dữ liệu rất lớn."
 },
 "179": {
  "p": "Which of the following window allocators",
  "e": "Flink có sẵn bốn window assigner: tumbling window (cửa sổ cố định, không chồng lấn), sliding window (cửa sổ cố định, trượt theo bước nên có thể chồng lấn), session window (chia theo khoảng không hoạt động, gap) và global window (một window chung cho mỗi key, cần trigger tự định nghĩa). Cả bốn đều được hỗ trợ."
 },
 "180": {
  "p": "Which of the following are Kafka's messa",
  "e": "Kafka có ba ngữ nghĩa giao nhận message: At Most Once (tối đa một lần, có thể mất nhưng không trùng), At Least Once (ít nhất một lần, không mất nhưng có thể trùng) và Exactly Once (đúng một lần). “At Least Twice” và “At Most Twice” không phải ngữ nghĩa của Kafka."
 }
};
