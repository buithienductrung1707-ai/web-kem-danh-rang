# US Buy — Cửa hàng sản phẩm nha khoa

Website bán hàng bằng tiếng Việt, gồm cửa hàng cho khách và trang quản trị. Frontend dùng HTML, CSS và JavaScript. Backend dùng Node.js, Express và SQLite, đồng thời phục vụ các trang web từ cùng một địa chỉ.

## Bản demo trực tuyến

| Trang | Đường dẫn |
| --- | --- |
| Trang chủ | [Mở trang chủ](https://web-kem-danh-rang.buithienductrung1707.workers.dev/) |
| Kem đánh răng | [Xem sản phẩm](https://web-kem-danh-rang.buithienductrung1707.workers.dev/danh-muc.html?danh-muc=kem-danh-rang) |
| Danh mục sản phẩm | [Mở danh mục](https://web-kem-danh-rang.buithienductrung1707.workers.dev/danh-muc.html) |
| Crest Arctic Fresh | [Xem Arctic Fresh](https://web-kem-danh-rang.buithienductrung1707.workers.dev/chi-tiet-san-pham.html?id=6) |
| Crest Brilliant Mint | [Xem Brilliant Mint](https://web-kem-danh-rang.buithienductrung1707.workers.dev/chi-tiet-san-pham.html?id=7) |
| Giỏ hàng | [Mở giỏ hàng](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dang-nhap.html?view=cart) |
| Xác nhận mua hàng | [Kiểm tra đơn hàng](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dang-nhap.html?view=checkout) |
| Đăng ký | [Tạo tài khoản](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dang-ky.html) |
| Đăng nhập, thông tin tài khoản | [Mở tài khoản](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dang-nhap.html) |
| Đơn hàng của tôi | [Xem đơn đã đặt](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dang-nhap.html?view=orders) |
| Tra cứu đơn hàng | [Tra cứu trạng thái đơn](https://web-kem-danh-rang.buithienductrung1707.workers.dev/tra-cuu.html) |
| Chăm sóc khách hàng | [Mở trung tâm hỗ trợ](https://web-kem-danh-rang.buithienductrung1707.workers.dev/cskh.html) |
| Coupon Shop | [Xem và kiểm tra mã giảm giá](https://web-kem-danh-rang.buithienductrung1707.workers.dev/coupon.html) |
| Điều khoản sử dụng | [Đọc điều khoản](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dieu-khoan.html) |
| Quản trị cửa hàng | [Đăng nhập quản trị](https://web-kem-danh-rang.buithienductrung1707.workers.dev/admin.html) |

Bản demo chạy trên Cloudflare Workers và SQLite-backed Durable Object thuộc gói miễn phí, sử dụng tên miền phụ `workers.dev`. Website tiếp tục hoạt động khi tắt máy tính cá nhân. Đăng nhập admin bằng tài khoản có trong database tại lần triển khai đầu tiên.

Đơn hàng, tài khoản, danh mục, tồn kho, quảng cáo, đánh giá sản phẩm, tin nhắn chăm sóc khách hàng, phiên đăng nhập và ảnh tải lên được lưu trên Cloudflare. Dữ liệu trực tuyến và [database trên máy](backend/shop.sqlite) được quản lý riêng. Lần triển khai đầu tiên nhập dữ liệu từ database của repo. Những lần cập nhật mã nguồn tiếp theo tiếp tục sử dụng dữ liệu trực tuyến đang có.

Bản demo hiện dùng thanh toán khi nhận hàng (COD). Để bật chuyển khoản, cần khai báo ba biến thông tin ngân hàng trong cấu hình Worker. Hướng dẫn SMTP bên dưới áp dụng cho bản Node.js local. Bật email trên Workers cần cấu hình SMTP và bộ xử lý gửi email, gồm hàng đợi thông báo đơn hàng.

## Chuẩn bị

- Cài [Git](https://git-scm.com/downloads) và [Node.js](https://nodejs.org/en/download). Môi trường đã kiểm tra là **Node.js 26.13.1**.
- Đăng nhập GitHub bằng tài khoản có quyền truy cập repo riêng tư này.
- Mở PowerShell hoặc Terminal trong VS Code. Các lệnh dưới đây dành cho Windows PowerShell và dùng `npm.cmd` đi kèm Node.js.

## Tải và chạy website trên máy cá nhân

Mở Terminal tại nơi bạn muốn lưu dự án, rồi chạy lần lượt từng dòng.

```powershell
git clone https://github.com/buithienductrung1707-ai/web-kem-danh-rang.git
cd web-kem-danh-rang
cd backend
node --version
npm.cmd ci
npm.cmd start
```

`npm.cmd ci` cài các thư viện theo phiên bản trong [package-lock.json](backend/package-lock.json). Khi máy chủ sẵn sàng, Terminal hiển thị `Cửa hàng đang chạy tại http://127.0.0.1:3000`.

Mở [website trên máy cá nhân](http://127.0.0.1:3000/) trong trình duyệt sau khi chạy máy chủ.

Giữ Terminal chạy trong lúc sử dụng website. Bấm **Ctrl + C** trong Terminal để dừng máy chủ. Ở lần mở tiếp theo, vào thư mục [backend/](backend/) rồi chạy `npm.cmd start`.

Các lệnh tạo admin, cấu hình và sao lưu bên dưới cũng chạy trong thư mục [backend/](backend/). Dùng `Get-Location` để kiểm tra vị trí hiện tại.

## Tài khoản quản trị

Repo đi kèm [shop.sqlite](backend/shop.sqlite), chứa dữ liệu của bản cài đặt hiện tại, gồm sản phẩm, banner, tài khoản và đơn hàng. Đăng nhập tài khoản quản trị có sẵn bằng mật khẩu đã đặt cho bản dữ liệu đó.

Để tạo tài khoản quản trị khi database chưa có tài khoản `admin`, dừng máy chủ bằng **Ctrl + C** rồi chạy nhóm lệnh sau. PowerShell sẽ hỏi mật khẩu và che nội dung bạn nhập.

```powershell
$shopAdminSecret = Read-Host 'Nhập mật khẩu admin' -AsSecureString
$env:SHOP_ADMIN_PASSWORD = [System.Net.NetworkCredential]::new('', $shopAdminSecret).Password
npm.cmd run tao-admin
Remove-Item Env:SHOP_ADMIN_PASSWORD
```

Tên đăng nhập được tạo là **admin**. Script chấp nhận mật khẩu dài từ 1 đến 128 ký tự. Khi tạo thành công, chương trình báo `Đã tạo tài khoản quản trị admin.`.

Nếu nhận thông báo `Tài khoản admin đã được tạo trước đó.`, chương trình đã tìm thấy tài khoản hiện hữu và kết thúc. Hãy đăng nhập bằng mật khẩu tương ứng với tài khoản trong database đó.

Chạy lại máy chủ rồi mở trang quản trị.

```powershell
npm.cmd start
```

## Mua hàng và xem đơn

Giao diện cửa hàng dùng tỷ lệ nội dung **125%** (điện thoại **108%**) trên trang chủ, danh mục, chi tiết sản phẩm và khu vực tài khoản/giỏ hàng/đơn hàng. Footer và cửa sổ hỗ trợ được phóng tương ứng; nội dung tự xuống dòng theo chiều rộng màn hình. Header và thanh danh mục có bố cục riêng gọn hơn, các nút vẫn giữ vùng bấm tối thiểu 44px. Menu tài khoản và hiệu ứng thêm giỏ dùng tọa độ màn hình gốc để tiếp tục mở đúng vị trí. Thay đổi này chỉ áp dụng khi xem trên màn hình, không thay đổi tỷ lệ trang in đơn hàng hoặc trang quản trị.

1. Bấm **Danh mục** trên menu để mở trang danh mục sản phẩm hoặc chọn trực tiếp tên danh mục trên thanh menu. Hiện US Buy chỉ hiển thị **Kem đánh răng**. Để mở lại một trong sáu danh mục đang ẩn, vào **Quản trị → Danh mục**, chọn danh mục, bật hiển thị và lưu. Lựa chọn này được giữ sau khi khởi động lại. Có thể tìm theo tên, mô tả, lọc mức giá, thương hiệu, còn hàng, yêu thích và sắp xếp. Ô tìm kiếm trên header tìm trong toàn bộ sản phẩm của các danh mục đang hiển thị.
2. Bấm ảnh hoặc tên sản phẩm để mở trang chi tiết. Ảnh thu nhỏ nằm bên trái ảnh lớn trên máy tính và xếp ngang dưới ảnh lớn trên điện thoại. Trên điện thoại, hai nút **Thêm vào giỏ hàng** và **Mua ngay** luôn nằm ở cuối màn hình. Khi sản phẩm có thông số **Quy cách**, khung giá ghi thêm dòng **Giá cho ...** (ví dụ **Giá cho 1 tuýp**). Khi sản phẩm chưa có đánh giá, phần đánh giá thu gọn thành một dòng. Rê chuột lên ảnh lớn để phóng to, dùng ảnh thu nhỏ hoặc mũi tên để chuyển ảnh. Xem mô tả, thông số, tình trạng hàng và đánh giá trước khi chọn số lượng. Dùng **Thêm vào giỏ** hoặc **Mua ngay** để tiếp tục mua hàng. Các thẻ sản phẩm ở trang chủ và danh mục hiện tên tối đa hai dòng, giá và nút **Thêm vào giỏ**. Hàng sao chỉ hiện khi sản phẩm đã có đánh giá, thanh **Đã bán** chỉ hiện khi đã bán ít nhất một sản phẩm; sản phẩm hết kho có nút **Hết hàng** bị vô hiệu hoá. Nút yêu thích chỉ xuất hiện ở trang chi tiết sản phẩm.
3. Mở **Giỏ hàng** trong khu vực tài khoản. Chọn từng sản phẩm hoặc **Chọn tất cả**, điều chỉnh số lượng và kiểm tra tiền của các sản phẩm đã chọn. Dùng biểu tượng thùng rác để xóa riêng hoặc **Xóa đã chọn** để xóa nhiều sản phẩm.
4. Bấm **Tạo đơn hàng** để mở bước xác nhận. Kiểm tra sản phẩm, địa chỉ nhận hàng, phương thức thanh toán và tổng tiền. Khách chưa đăng nhập điền thông tin nhận hàng ở bước này.
5. Bấm **Xác nhận đơn hàng** để gửi đơn. Khi máy chủ trả kết quả hợp lệ, website chuyển sang **Đơn hàng của tôi** và hiện thông báo kèm mã đơn cùng **Xem chi tiết**. Khách chưa đăng nhập cũng nhận thông báo này và có thể mở tra cứu; danh sách đơn trong tài khoản vẫn yêu cầu đăng nhập. Các sản phẩm chưa chọn tiếp tục nằm trong giỏ hàng.

Bước xác nhận có liên kết nhỏ **Quay lại giỏ hàng** ngay trên nút **Xác nhận đơn hàng**. Liên kết giữ nguyên lựa chọn sản phẩm và tạm khóa trong lúc đang gửi đơn. Website chỉ chuyển trang sau khi xác minh mã đơn, số tiền, phương thức thanh toán và trạng thái trong phản hồi. Khi kết quả gửi chưa rõ, trang giữ nút **Thử gửi lại** cùng mã yêu cầu cũ. Nếu trình duyệt không chuyển được thông báo hoặc chưa lưu được giỏ còn lại, trang giữ mã đơn và nút **Xem đơn hàng của tôi** để khách tiếp tục. Giỏ hàng không còn nút **Cập nhật sản phẩm**; nếu tải sản phẩm gặp lỗi, thông báo hướng dẫn kiểm tra kết nối và tải lại trang.

Thông báo nhận đơn được chuyển một lần qua `sessionStorage`, có hạn năm phút và chỉ hiện đúng tài khoản hoặc phiên khách đã đặt đơn. Nội dung chỉ gồm mã đơn, tiền và trạng thái; số điện thoại không được đưa vào URL. Sau khi tải lại trang, thông báo một lần được bỏ đi; thành viên tiếp tục xem đơn thực tế từ tài khoản. Khi bấm **Xem chi tiết**, hệ thống sử dụng cơ chế chuyển thông tin tra cứu của phiên hiện có; khách có thể nhập lại số điện thoại nếu trình duyệt không nhớ thông tin này.

Khung **Thông tin đơn hàng** trong giỏ hiển thị tổng số lượng sản phẩm đã chọn, tạm tính, giảm giá và tổng thanh toán. Bước xác nhận đặt thông tin nhận hàng và phương thức thanh toán bên trái; danh sách sản phẩm, khung giảm giá và **Đơn hàng của bạn** ở bên phải. Trên màn hình nhỏ, các khu vực xếp dọc theo thứ tự nhập thông tin rồi kiểm tra đơn. Số lượng và tiền trong phần xác nhận lấy từ bản đơn đang xác nhận hoặc đã nhận mã, kể cả khi các sản phẩm chưa chọn còn lại trong giỏ.

Phí vận chuyển hiện hiển thị **Chưa tính**, giảm giá là **0 ₫** và tổng tiền chỉ gồm tiền sản phẩm. Ô mã giảm giá trong giỏ và bước xác nhận đã bật: nhập mã rồi bấm **Áp dụng** hoặc Enter để kiểm tra. Nút **Áp dụng** dùng nền đen đặc và chữ trắng, kể cả khi rê chuột, trong cả hai chế độ sáng/tối. Mã không tồn tại hoặc không hợp lệ hiện **Mã không khả dụng.**; mất kết nối có thông báo thử lại riêng. Trong lúc kiểm tra, nút đặt hàng tạm khóa. Shop chưa phát hành mã có mức giảm và điều kiện cụ thể nên mọi mã hiện đều chưa khả dụng; hệ thống chưa thay đổi giá hay tính chiết khấu.

Lối tắt **Coupon** cạnh **CSKH** mở [Coupon Shop](https://web-kem-danh-rang.buithienductrung1707.workers.dev/coupon.html), gồm khu vực thẻ ưu đãi, tìm kiếm, bộ lọc, hướng dẫn và ô kiểm tra mã. Trang hiện trạng thái trống khi chưa có ưu đãi. Thiết kế thẻ và cách duyệt tham khảo [hướng dẫn Gift Cards của Amazon](https://images-na.ssl-images-amazon.com/images/G/01/rainier/GiftCardStyleGuide512.pdf), sử dụng màu và biểu tượng riêng của cửa hàng.

API công khai: `GET /api/coupons` hiện trả `[]`; `POST /api/coupons/validate` nhận `{code}` và trả `{available:false,message:"Mã không khả dụng."}` với mã chưa được phát hành. Mã tối đa 64 ký tự chữ, số, gạch ngang hoặc gạch dưới; giới hạn 20 lần kiểm tra mỗi phút và phản hồi không được cache. Chưa có chức năng phát hành hay quản trị mã. Để áp dụng ưu đãi thực tế, cần bổ sung chính sách mã và tính giảm giá trên backend trước khi công bố mã khả dụng.

Khu vực tài khoản có thanh bên nhỏ gọn hơn và lề trái hẹp để tăng chỗ cho giỏ hàng, đặt hàng và lịch sử đơn. Các nút **Đăng nhập** của khách dùng màu chủ đạo xanh ngọc/mint theo chế độ sáng/tối; khi đã đăng nhập, header tiếp tục hiển thị lời chào và avatar như trước.

**Tài khoản**, **Giỏ hàng** và **Đơn hàng** dùng chung bố cục có thanh điều hướng bên trái. Có thể mở trực tiếp [hồ sơ](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dang-nhap.html), [giỏ hàng](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dang-nhap.html?view=cart), [xác nhận mua hàng](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dang-nhap.html?view=checkout) và [đơn hàng](https://web-kem-danh-rang.buithienductrung1707.workers.dev/dang-nhap.html?view=orders). Giỏ rỗng hiển thị nút **Tiếp tục mua sắm** để mở trang danh mục và nút xem đơn hàng. Các đường dẫn giỏ hàng, đơn hàng cũ tự chuyển về khu vực tương ứng.

Giỏ hàng và bước xác nhận hỗ trợ mua khi chưa đăng nhập. Lựa chọn sản phẩm được giữ khi chuyển giữa giỏ và xác nhận trong cùng tab. Khi chưa nhận được kết quả gửi đơn, giữ trang hoặc mở lại bước xác nhận rồi bấm **Thử gửi lại** để tiếp tục cùng lần đặt hàng.

Lần gửi đang chờ giữ nguyên mã yêu cầu khi đổi phiên đăng nhập. Đăng nhập đúng tài khoản đã bắt đầu lần gửi để xem thông tin nhận hàng và kiểm tra lại kết quả.

Khi thêm sản phẩm thành công, ảnh sản phẩm bay tới biểu tượng giỏ hàng trên header và số lượng trên giỏ nhấn sáng nhẹ. Nếu thiết bị bật chế độ giảm chuyển động, phản hồi được rút gọn để hạn chế hiệu ứng.

Trang chi tiết sản phẩm có khung giá nền teal đậm và giá bán lớn chuyển sắc mint–xanh nhạt để đồng bộ tông web. Nút **Thêm vào giỏ hàng →** dùng màu đỏ–cam chuyển sắc. Nút **Mua ngay** nằm bên cạnh trên máy tính, xếp xuống dưới trên điện thoại. Giá bán vẫn lấy từ sản phẩm do admin quản lý; mục **Tạm tính** cập nhật theo số lượng đã chọn và các nút mua bị vô hiệu hóa khi không còn số lượng khả dụng. Dòng hướng dẫn rê chuột dưới ảnh đã được bỏ; các chức năng phóng to và chuyển ảnh vẫn sử dụng được.

Nút yêu thích chỉ có ở trang chi tiết sản phẩm, dùng biểu tượng trái tim đỏ trong hình tròn. Bấm để lưu hoặc bỏ yêu thích, trái tim được tô đầy và sáng lên khi đã chọn; dòng xác nhận được ẩn trực quan và vẫn thông báo cho trình đọc màn hình. Danh sách được lưu trên trình duyệt đang dùng và tiếp tục dùng được với bộ lọc **Yêu thích** trên trang danh mục.

Khách có thể đăng ký bằng email, mật khẩu, họ tên, số điện thoại và địa chỉ. Mật khẩu khách hàng dài từ 8 đến 128 ký tự. Khi đã đăng nhập, đơn hàng sử dụng địa chỉ nhận hàng mặc định trong tài khoản.

Sau khi đăng nhập, góc tài khoản hiện **Xin chào** và hai từ đầu, cuối trong họ tên. Ví dụ **Nguyễn Văn An** hiện **Nguyễn An**. Avatar mặc định có chữ **NA**, màu nền và chữ được chọn ngẫu nhiên từ các cặp màu có tương phản rõ, giữ ổn định trên cùng trình duyệt. Tên một từ dùng hai chữ cái đầu, ví dụ **Trung** có avatar **TR**. Ảnh đại diện đã tải lên được hiển thị trên header và trang tài khoản.

Bấm khu vực **Xin chào** trên header để mở menu tài khoản, gồm **Giỏ hàng của tôi**, **Đơn hàng của tôi**, **Cài đặt tài khoản** và **Đăng xuất**. Chọn mục cần sử dụng hoặc bấm ra ngoài, nhấn **Escape** để đóng menu. Khi chưa đăng nhập, menu có lựa chọn đăng nhập, đăng ký và mở giỏ hàng.

### Ảnh và đánh giá sản phẩm

Trên trang chi tiết, các nút chuyển ảnh hỗ trợ bàn phím. Điện thoại dùng ảnh thu nhỏ và các nút mũi tên. Sản phẩm chỉ có một ảnh sẽ không chuyển được sang ảnh khác. Thêm ảnh ở **Admin → Sản phẩm → Ảnh bổ sung** để mở rộng thư viện ảnh. Mỗi sản phẩm hỗ trợ một ảnh chính và tối đa bảy ảnh bổ sung.

Tình trạng còn hàng, cảnh báo sắp hết hàng và số lượng đã bán lấy từ dữ liệu thực tế. Số đã bán chỉ tính các đơn ở trạng thái **Hoàn thành**. Giá trên trang là giá bán hiện tại của sản phẩm.

Khu vực đánh giá có điểm trung bình, phân bố từ một đến năm sao, bộ lọc theo số sao hoặc có bình luận, sắp xếp và phân trang. Sản phẩm chưa có đánh giá hiển thị trạng thái trống.

Đăng nhập và bấm **Viết đánh giá** để chọn từ một đến năm sao, kèm nội dung tối đa 2.000 ký tự nếu muốn. Tài khoản chỉ được đánh giá sản phẩm đã mua trong đơn **Hoàn thành**. Mỗi tài khoản có một đánh giá cho từng sản phẩm và có thể chỉnh sửa đánh giá của mình. Đánh giá công khai hiển thị tên rút gọn và nhãn **Đã mua hàng**, không hiển thị email, số điện thoại hay địa chỉ.

### Quản lý tài khoản cá nhân

Chọn **Cài đặt tài khoản** trong menu tài khoản trên header để mở trang **Thông tin tài khoản**. Thanh bên hiển thị họ tên, số điện thoại và mã khách hàng được ghép từ `KH` cùng ID tài khoản.

- Trong tab **Thông tin tài khoản**, chỉnh **Họ**, **Tên**, **Số điện thoại** rồi bấm **Cập nhật**. Bấm **Hoàn tác** để đưa các ô nhập về thông tin đã lưu. Email dùng để đăng nhập được hiển thị ở chế độ chỉ xem.
- Bấm **Thay đổi** ở ảnh đại diện để chọn JPG, PNG hoặc WebP. Ảnh đầu vào tối đa **20 MiB**, được cắt vuông ở giữa, thu về **512 × 512px** và nén trước khi tải lên. Bấm **Xoá ảnh** để dùng lại avatar chữ cái.
- Tab **Thay đổi mật khẩu** yêu cầu mật khẩu hiện tại, mật khẩu mới và nhập lại mật khẩu mới. Đổi thành công sẽ tiếp tục phiên hiện tại và yêu cầu các phiên khác đăng nhập lại. Nếu máy chủ thông báo mật khẩu đã đổi nhưng phiên chưa lưu được, đăng nhập bằng mật khẩu mới.
- **Sổ địa chỉ giao nhận** hỗ trợ tối đa **5 địa chỉ**, gồm người nhận, số điện thoại và địa chỉ. Địa chỉ đầu tiên tự động được đặt làm mặc định. Thẻ mặc định có viền và nhãn đỏ; tên, điện thoại nằm ở đầu thẻ, địa chỉ và các nút **Đặt mặc định**, **Sửa**, **Xoá** nằm bên dưới. Thông tin người nhận được quản lý riêng với họ tên và số điện thoại cá nhân.

Các nút chính trong tài khoản (**Cập nhật**, **Thêm địa chỉ**, **Lưu địa chỉ**, **Cập nhật mật khẩu**) dùng nền chuyển đỏ–cam và chữ trắng. Nút **Đăng xuất** dùng màu đỏ. Phần **Câu hỏi thường gặp** trên trang chủ có tiêu đề và liên kết nhắn tin tới trang **Chăm sóc khách hàng** ở cột trái, năm câu hỏi mở/thu gọn ở cột phải. Câu đầu mở sẵn; các câu hỏi có đường phân cách và biểu tượng tròn **+ / ×**. Màn hình hẹp xếp hai khu vực theo chiều dọc. Liên kết tra cứu vẫn có trong câu trả lời và cuối trang.

Thông tin nhận hàng cũ được chuyển thành địa chỉ đầu tiên khi mở sổ địa chỉ. Xoá địa chỉ mặc định sẽ chọn địa chỉ còn lại đầu tiên làm mặc định. Khi sổ trống, thêm địa chỉ nhận hàng để tiếp tục đặt hàng. Khi có lỗi phiên bản, đóng cửa sổ chỉnh sửa, bấm **Tải lại địa chỉ** rồi kiểm tra thông tin hiện tại.

**Danh mục nổi bật**, menu **Danh mục** và các thẻ trên trang danh mục dùng chung danh sách do quản trị quản lý. Thẻ hiển thị số sản phẩm đang bán thực tế của từng danh mục. Bấm tên danh mục để xem phần giới thiệu cùng các sản phẩm thuộc danh mục đó. Danh mục chưa có sản phẩm hiển thị thông báo đang cập nhật. Nút mũi tên giúp cuộn khi có nhiều danh mục.

Trang **Danh mục sản phẩm** có tiêu đề lớn chuyển sắc xanh ngọc–xanh dương–tím, biểu tượng răng miệng và các nhãn mô tả ngắn. Màu chữ được điều chỉnh theo chế độ sáng/tối và có màu dự phòng cho chế độ tương phản cao. Trang không hiển thị nhãn **Tổng … sản phẩm**. Khi mở một danh mục riêng, tên và mô tả do admin quản lý xuất hiện ở phần giới thiệu; khối tiêu đề **Danh mục sản phẩm** được ẩn để tránh lặp nội dung. Bộ lọc, số lượng sản phẩm thực tế trên thẻ danh mục và kết quả lọc, cùng thanh số đã bán vẫn hoạt động như trước.

Bộ lọc trên trang danh mục được giữ trong URL khi tải lại hoặc chuyển danh mục. Các khoảng giá gồm dưới 50.000 ₫, từ 50.000 đến 100.000 ₫ và trên 100.000 ₫. **Mới nhất** sắp xếp theo mã sản phẩm mới được tạo. Thương hiệu lấy từ thông số **Thương hiệu** hoặc **Brand** trong trình chỉnh sửa sản phẩm của admin. Những sản phẩm chưa nhập thông số này vẫn xuất hiện khi chọn **Tất cả thương hiệu**.

Hai lựa chọn **Còn hàng** và **Yêu thích** xếp theo chiều dọc, bên phải **Thương hiệu** và nằm chung khung bộ lọc. Dùng **Xóa bộ lọc** để trở về toàn bộ sản phẩm.

Menu ngang có **Danh mục** và hai lối tắt **Coupon**, **CSKH** nằm cạnh nhau theo thứ tự này. Bấm logo cửa hàng hoặc liên kết trong breadcrumb để về trang chủ. Các đường dẫn cũ `/san-pham.html` và `/kem-danh-rang.html` tự chuyển sang giao diện danh mục mới, giữ từ khóa và các tham số lọc.

Khách mua bằng thông tin nhận hàng nhập tại giỏ có thể điền thêm email để nhận thông báo. Tồn kho trên máy chủ được trừ khi đơn hàng được tạo thành công.

### Theo dõi đơn hàng

- Mở **Tra cứu đơn hàng** ở cuối trang hoặc **Xem chi tiết** trên một đơn. Sau khi xác minh mã đơn và số điện thoại, trang hiển thị trạng thái hiện tại, mô tả, ngày đặt, cập nhật gần nhất, phương thức thanh toán, tiền sản phẩm và lịch sử chi tiết. Thời gian được hiển thị theo giờ Việt Nam; mốc chưa có dữ liệu được ghi rõ, không tự đặt thời gian giao dự kiến. Trang vẫn không có danh sách mã lưu trên trình duyệt, nút sao chép mã hoặc thêm lại sản phẩm vào giỏ.
- Mở **Đơn hàng** trên thanh bên tài khoản sau khi đăng nhập để xem lịch sử. Có thể lọc theo khoảng ngày, mã đơn hoặc tên sản phẩm, trạng thái và sắp xếp mới nhất hoặc cũ nhất.
- Hàng lọc chính gồm **Từ ngày**, **Đến ngày**, ô tìm mã đơn/tên sản phẩm dạng bo tròn và lựa chọn sắp xếp. Hàng dưới hiển thị số đơn thực tế đang khớp bộ lọc và lựa chọn trạng thái. Kết quả tự cập nhật khi đổi ngày, trạng thái hoặc sắp xếp; ô tìm kiếm cập nhật sau khi dừng gõ một chút và hỗ trợ **Enter** để tìm ngay. Xoá nội dung từng ô hoặc chọn **Tất cả** để bỏ điều kiện tương ứng. Các ô tự xuống hàng theo chiều rộng khu vực đơn hàng để phù hợp với điện thoại, thanh bên tài khoản và banner.
- Khi chưa có đơn hoặc không có kết quả phù hợp, giao diện hiển thị biểu tượng kiện hàng, thông báo **Không có đơn ở mục này** và hướng dẫn phù hợp. Trạng thái trống không có nút danh mục hoặc phân trang. Khi kết nối gặp lỗi, dùng **Kiểm tra lại tài khoản** để thử lại.
- Thẻ đơn hiển thị ảnh sản phẩm, tổng tiền và badge trạng thái, không còn thanh tiến trình bốn bước. Bấm **Xem chi tiết** để mở tra cứu với tiến trình: **Mới nhận** hồng, **Đã xác nhận** vàng, **Đang giao** xanh dương và **Hoàn thành** xanh lá. Mốc đã ghi nhận có dấu tích và thời gian thực tế; mốc hiện tại được nhấn mạnh, các mốc còn lại ghi **Chưa ghi nhận**. Đơn hủy có phần giải thích riêng và ẩn tiến trình giao hàng. **Mua lại** trên thẻ đơn tiếp tục thêm sản phẩm vào giỏ.
- Đơn thuộc tài khoản của bạn và đang ở trạng thái **Mới nhận** có nút **Xóa đơn** màu đỏ ở góc dưới trái. Hộp thoại xác nhận cho phép **Giữ lại đơn** hoặc xóa vĩnh viễn. Khi xóa thành công, số lượng hàng đã giữ cho đơn được hoàn lại vào kho và danh sách cập nhật theo bộ lọc đang dùng. Máy chủ kiểm tra chủ sở hữu và trạng thái hiện tại; đơn đã chuyển sang trạng thái khác sẽ không bị xóa bằng thao tác này. Mã lần gửi của đơn đã xóa được giữ để các lần thử gửi lại không tạo lại đơn hoặc hoàn kho thêm lần nữa.

Các trạng thái đơn hàng được hiển thị theo luồng xử lý.

| Mã trạng thái | Ý nghĩa |
| --- | --- |
| `NEW` | Đã nhận đơn hàng |
| `CONFIRMED` | Đã xác nhận |
| `SHIPPING` | Đang giao hàng |
| `COMPLETED` | Đã hoàn thành |
| `CANCELLED` | Đã hủy |

## Trò chuyện với cửa hàng

Trang **Chăm sóc khách hàng** tại `/cskh.html` có hướng dẫn hỗ trợ đơn hàng, tài khoản, sản phẩm, các câu hỏi thường gặp mở/thu gọn và nút mở cuộc trò chuyện hiện có. Nhấn nút trên trang hoặc bong bóng góc phải để mở cùng cửa sổ chat; nhập nội dung và bấm **Gửi tin nhắn** để gửi đến mục CSKH trong trang quản trị. Đóng cửa sổ hoặc nhấn **Escape** sẽ đưa focus về nút vừa mở chat. Trang chưa hiển thị email liên hệ; khi có email chính thức, thêm lại vào [cskh.html](backend/public/cskh.html) và mục Câu hỏi thường gặp ở [index.html](backend/public/index.html).

Trang **Điều khoản sử dụng** tại `/dieu-khoan.html` có mục lục và bảy phần về phạm vi, thông tin sản phẩm, đặt hàng/thanh toán, giao nhận/thay đổi đơn, dữ liệu cá nhân, cách sử dụng website và liên hệ. Nội dung hiện dành cho bản demo; thông tin đơn vị bán hàng và chính sách chi tiết cần được cập nhật trước khi vận hành chính thức. Hai trang cùng dùng header, chế độ sáng/tối, tỷ lệ nội dung 125% và được liên kết trong cột **Tài khoản & hỗ trợ** ở footer các trang cửa hàng.

Bấm bong bóng chat ở góc phải dưới các trang cửa hàng để mở cửa sổ **Chăm sóc khách hàng**. Nhập nội dung rồi bấm **Gửi tin nhắn**. Có thể thêm tên trước tin nhắn đầu tiên. Khách có thể gửi tin khi chưa đăng nhập và dùng các liên kết trong cửa sổ để tra cứu đơn hoặc xem sản phẩm.

Tin nhắn và phản hồi của cửa hàng được lưu trong database. Cuộc trò chuyện tự cập nhật mỗi **10 giây** khi cửa sổ chat đang mở và trang đang hiển thị. Khi thu gọn chat, cuộc trò chuyện đã bắt đầu vẫn được kiểm tra để hiện **huy hiệu đỏ chứa số phản hồi chưa đọc** trên bong bóng. Chỉ tin của cửa hàng được tính; tin khách gửi và những tin đã nhận trước đó không bị cộng trùng. Số lớn hơn 99 hiện **99+**, tên truy cập của nút vẫn đọc đầy đủ số tin. Bấm nút đóng hoặc phím **Escape** để thu gọn về bong bóng.

Phản hồi được ghi nhận đã đọc khi cửa sổ chat đang mở trên tab đang được sử dụng và khách đã cuộn tới tin mới ở cuối cuộc trò chuyện. Nếu đang cuộn xem tin cũ, phản hồi mới tiếp tục được tính cho đến khi cuộn xuống đọc. Trạng thái đọc được giữ trên cùng trình duyệt khi tải lại hoặc chuyển trang và đồng bộ giữa các tab của cùng cuộc trò chuyện. Tab ẩn tạm ngừng kiểm tra; quay lại tab sẽ cập nhật. Lỗi mạng không xóa số chưa đọc đang hiện. Cuộc trò chuyện cũ chưa có mốc đã đọc sẽ tính các phản hồi là chưa đọc cho đến lần mở xem đầu tiên.

API `GET /api/support/summary?readAfter=0` dùng cùng token riêng như API tin nhắn, trả mã cuộc trò chuyện, số phản hồi chưa đọc và ID tin gần nhất. API không trả nội dung tin nhắn và không ghi dữ liệu. Mốc đã đọc được lưu riêng theo token trong `localStorage`, không lưu thêm nội dung trò chuyện.

Trình duyệt lưu mã truy cập riêng để mở lại cuộc trò chuyện trên cùng website. Dùng lại trình duyệt đó để xem phản hồi. Xóa dữ liệu website hoặc đổi trình duyệt sẽ tạo cuộc trò chuyện mới. Nếu trình duyệt chặn lưu dữ liệu, cửa sổ sẽ thông báo cần giữ trang để tiếp tục xem tin nhắn.

Khi mất kết nối, nội dung chưa xác nhận được giữ lại. Bấm **Thử gửi lại** để hệ thống kiểm tra kết quả và tiếp tục gửi, tránh tạo tin nhắn trùng.

## Sử dụng trang quản trị

Mở [trang quản trị trực tuyến](https://web-kem-danh-rang.buithienductrung1707.workers.dev/admin.html) và đăng nhập bằng tài khoản quản trị của bản demo.

### Chăm sóc khách hàng

Chọn **Chăm sóc khách hàng** trong menu quản trị. Danh sách sắp xếp theo tin nhắn mới nhất, cuộc trò chuyện có tin cuối từ khách hiển thị **Chờ phản hồi**. Chọn một cuộc trò chuyện, nhập câu trả lời rồi bấm **Gửi trả lời**. Khách xem được câu trả lời trong cửa sổ chat của họ.

Tin nhắn tự cập nhật mỗi **10 giây** khi đang xem mục này. Bấm **Tải lại tin nhắn** để kiểm tra ngay. Khi kết quả gửi chưa xác nhận, giữ nội dung và bấm **Kiểm tra và gửi lại**. Đăng xuất sẽ đóng quyền xem tin nhắn trong phiên quản trị.

### Danh mục

Mở **Danh mục** trong quản trị để thêm hoặc chỉnh sửa tên, đường dẫn không dấu, mô tả, ảnh, thứ tự và trạng thái hiển thị. Số thứ tự nhỏ xuất hiện trước. Mô tả hiện ở đầu trang của danh mục đó. Các danh mục được bật xuất hiện đồng thời ở trang chủ, trang danh mục và menu **Danh mục** sau khi tải lại trang cửa hàng. Gán sản phẩm vào danh mục trong trình chỉnh sửa sản phẩm để đưa sản phẩm vào đúng trang.

Dùng **Chọn ảnh từ máy tính** rồi **Tải ảnh lên**, hoặc nhập đường dẫn ảnh có sẵn. Bấm **Thêm danh mục** hoặc **Lưu danh mục** để áp dụng. Danh mục có sản phẩm cần chuyển các sản phẩm sang danh mục khác trước khi xóa. Danh mục mặc định dành cho sản phẩm cũ có thể ẩn. Khi có thông báo phiên bản đã thay đổi, bấm **Tải lại danh mục** trước khi lưu tiếp.

### Sản phẩm

- Chọn **Thêm sản phẩm** hoặc chọn một sản phẩm hiện có. Biểu mẫu chia thành thông tin cơ bản, ảnh, nội dung chi tiết và tồn kho cùng trạng thái hiển thị.
- Điền tên, giá bán bằng đồng Việt Nam, danh mục và mô tả ngắn. Mô tả ngắn dùng trong danh sách và trang chi tiết sản phẩm.
- Trong phần ảnh, đặt một ảnh chính và tối đa **7 ảnh bổ sung**. Có thể nhập đường dẫn ảnh hoặc tải ảnh từ máy tính, thay đổi thứ tự và gỡ ảnh bổ sung.
- Trong **Nội dung chi tiết**, điền ô **Giới thiệu và hướng dẫn sử dụng** tối đa **12.000 ký tự**. Nội dung hiển thị theo đoạn văn bên dưới khu vực mua hàng của trang sản phẩm.
- Thêm tối đa **12 thông số**, mỗi dòng gồm tên và giá trị. Chẳng hạn tên thông số là Thương hiệu, giá trị là tên thương hiệu trên bao bì.
- Để thêm bàn chải, chọn **Bàn chải đánh răng** trong ô **Danh mục sản phẩm**, điền thông tin và lưu. Giỏ hàng hỗ trợ sản phẩm từ nhiều danh mục trong cùng đơn.
- Khi dùng ảnh từ máy tính, chọn ảnh chính hoặc ảnh bổ sung rồi bấm **Lưu sản phẩm**. Website tự tải ảnh đã chọn lên trước khi lưu. Có thể dùng **Tải ảnh lên** hoặc **Tải ảnh vào bộ sưu tập** để xem trước, sau đó bấm **Lưu sản phẩm**. Đường dẫn ảnh bổ sung đang nhập cũng được thêm khi lưu, không cần nhập đường dẫn nếu chọn ảnh từ máy tính. Nếu tải ảnh gặp lỗi, bản chỉnh sửa được giữ để thử lại.
- Định dạng ảnh hỗ trợ gồm JPEG, PNG và WebP, dung lượng tối đa **5 MiB**.

Sau khi lưu và bật hiển thị, dùng liên kết xem trang sản phẩm để kiểm tra giao diện. Mỗi sản phẩm dùng địa chỉ chi tiết riêng theo ID và tự nhận nội dung mới sau khi tải lại trang.

Khi báo thông tin đã thay đổi hoặc kết quả lưu chưa xác nhận, bấm **Tải lại sản phẩm** để kiểm tra dữ liệu hiện tại trước khi chỉnh tiếp.

US Buy bán lẻ bốn loại Crest 3D White gồm Advanced Arctic Fresh, Whitening Brilliant Mint, Advanced Radiant Mint và Brilliance Vibrant Peppermint. Giá khởi tạo là 155.000 ₫ mỗi tuýp. Ảnh hộp minh họa bao bì gốc. Quản trị viên có thể sửa giá, ảnh, thông số và bật theo dõi tồn kho cho từng loại trong mục Sản phẩm. Lần khởi động đầu tiên sau cập nhật lưu trữ các sản phẩm cũ và đánh giá liên quan, giữ nguyên lịch sử đơn hàng. Các lần khởi động sau giữ nguyên thay đổi của quản trị viên.

### Quảng cáo

Mở mục **Quảng cáo** trong trang quản trị và chọn nhóm cần quản lý.

- **Quảng cáo đầu trang** quản lý các ảnh quảng cáo ngang ở đầu trang chủ. Khi có nhiều quảng cáo đang hiển thị, chúng tự chuyển mỗi **4 giây**. Dùng nút **‹** và **›** ở hai bên để chuyển quảng cáo trước hoặc tiếp theo, hoặc chọn các nút chấm bên dưới.
- **Quảng cáo hai bên** quản lý banner dọc ở mép trái và phải website, xuất hiện trên màn hình từ **1280px**. Chọn vị trí **Bên trái website** hoặc **Bên phải website** cho từng banner. Khi một bên có nhiều banner đang hiển thị, chúng luân phiên mỗi **5 giây**.

Trong mỗi nhóm, bấm **Thêm quảng cáo** để tạo mới, hoặc chọn một quảng cáo có sẵn để sửa tiêu đề, mô tả, ảnh, nhãn và liên kết nút, thứ tự cùng trạng thái hiển thị. Số thứ tự nhỏ được hiển thị trước. Để ẩn quảng cáo, bỏ chọn **Hiển thị trên website** rồi lưu.

Ảnh từ máy tính cần được **Tải ảnh lên** trước khi bấm **Thêm quảng cáo** hoặc **Lưu quảng cáo**. Bấm **Xóa quảng cáo** và xác nhận trong hộp thoại để xóa quảng cáo đang chọn. Khi nhóm trống, dùng **Thêm quảng cáo** để bắt đầu lại.

Nội dung cả hai nhóm được lưu trong database và quản lý qua trang admin. Tải lại trang cửa hàng để xem thay đổi. Khi có thông báo phiên bản đã thay đổi hoặc kết quả lưu chưa xác nhận, bấm **Tải lại quảng cáo** để kiểm tra danh sách hiện tại.

### Đơn hàng

- Xem thống kê, tìm kiếm, lọc danh sách và xuất CSV.
- Cập nhật theo trình tự `NEW → CONFIRMED → SHIPPING → COMPLETED`.
- Có thể hủy đơn từ trạng thái `NEW` hoặc `CONFIRMED`.
- Dùng thao tác xóa đơn hàng và xác nhận trên hộp thoại khi cần xóa.

Để xem 20 đơn gần nhất trong Terminal, dùng lệnh sau.

```powershell
npm.cmd run xem-don
```

## Cấu hình chuyển khoản và email

Dừng máy chủ bằng **Ctrl + C** trước khi chạy lại với cấu hình mới.

Ở lần cấu hình đầu tiên, tạo tệp `smtp.env` từ [mẫu cấu hình](backend/config/smtp.env.example), rồi mở để điền thông tin.

```powershell
Copy-Item -LiteralPath config/smtp.env.example -Destination smtp.env
notepad smtp.env
```

Tệp `smtp.env` được đặt trong thư mục [backend/](backend/). Điền thông tin SMTP do nhà cung cấp email của bạn cấp.

```dotenv
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=ten-dang-nhap-smtp
SMTP_PASS=mat-khau-smtp
SMTP_FROM=Cua hang kem danh rang <no-reply@example.com>
SHOP_PUBLIC_URL=http://127.0.0.1:3000
```

`SHOP_PUBLIC_URL` là địa chỉ gốc dùng để tạo liên kết trong email. Bản chạy trên máy dùng `http://127.0.0.1:3000`. Địa chỉ của bản demo là `https://web-kem-danh-rang.buithienductrung1707.workers.dev`. Nhà cung cấp dùng cổng 465 thường yêu cầu `SMTP_SECURE=true`, còn cổng 587 thường dùng `SMTP_SECURE=false`.

Để cấu hình chuyển khoản, thêm ba dòng sau vào cùng tệp và thay bằng thông tin ngân hàng thực tế của cửa hàng.

```dotenv
SHOP_BANK_NAME=Ten ngan hang
SHOP_BANK_ACCOUNT_NUMBER=So tai khoan
SHOP_BANK_ACCOUNT_HOLDER=Ten chu tai khoan
```

Chạy website với tệp cấu hình đã tạo.

```powershell
node --env-file=smtp.env server.cjs
```

Khách chọn **Chuyển khoản ngân hàng** tại giỏ hàng và làm theo thông tin hiển thị cùng đơn. Việc kiểm tra tiền chuyển khoản và đối soát do cửa hàng thực hiện thủ công.

SMTP phục vụ email đặt lại mật khẩu và thông báo đơn hàng. Liên kết đặt lại mật khẩu có thời hạn **30 phút**. Thông báo đơn được lưu trong hàng đợi của database để máy chủ xử lý gửi. Hãy kiểm tra thư nhận bằng địa chỉ email của bạn sau khi cấu hình nhà cung cấp SMTP.

## Dữ liệu và sao lưu

| Thành phần | Vị trí |
| --- | --- |
| Database SQLite | [backend/shop.sqlite](backend/shop.sqlite) |
| Ảnh sản phẩm, quảng cáo và ảnh đại diện tải lên | [backend/public/uploads/products/](backend/public/uploads/products/) |
| Ảnh giao diện có sẵn | [backend/public/assets/](backend/public/assets/) |
| Cấu hình cục bộ do bạn tạo | `backend/smtp.env` |

Database được mở và khởi tạo schema khi máy chủ chạy. Khi sử dụng một database mới, chương trình tạo sản phẩm mẫu, ba quảng cáo đầu trang và hai banner hai bên. Bản database đang nằm trong repo lưu dữ liệu của cửa hàng tại thời điểm commit.

Để sao lưu, dừng máy chủ bằng **Ctrl + C**, rồi chạy từ thư mục [backend/](backend/). Các lệnh tạo một thư mục có thời gian ở cùng cấp với thư mục dự án.

```powershell
$shopBackupFolder = Join-Path ..\.. ('backup-kem-danh-rang-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
New-Item -ItemType Directory -Path $shopBackupFolder
Copy-Item -LiteralPath shop.sqlite -Destination $shopBackupFolder
Copy-Item -LiteralPath public/uploads -Destination $shopBackupFolder -Recurse
if (Test-Path -LiteralPath smtp.env) {
    Copy-Item -LiteralPath smtp.env -Destination $shopBackupFolder
}
```

Khi khôi phục, dừng máy chủ và chép database, thư mục ảnh cùng cấu hình về đúng vị trí trong bảng trên, rồi khởi động lại. Quản lý bản sao lưu và quyền truy cập repo phù hợp với dữ liệu tài khoản, thông tin nhận hàng đang lưu trong database.

## Cấu trúc mã nguồn

| Đường dẫn | Nội dung |
| --- | --- |
| [backend/public/](backend/public/) | Các trang HTML, CSS, JavaScript và ảnh giao diện |
| [backend/src/server.cjs](backend/src/server.cjs) | Chạy máy chủ Node.js trên máy cá nhân |
| [backend/src/app.cjs](backend/src/app.cjs) | Ứng dụng Express, API công khai và phục vụ frontend |
| [backend/src/routes/admin.cjs](backend/src/routes/admin.cjs) | Đăng nhập và API quản trị |
| [backend/src/routes/account.cjs](backend/src/routes/account.cjs) | Tài khoản, hồ sơ, đơn của khách và khôi phục mật khẩu |
| [backend/src/services/customer-addresses.cjs](backend/src/services/customer-addresses.cjs) | Sổ địa chỉ cá nhân, địa chỉ mặc định và dữ liệu hồ sơ |
| [backend/src/routes/support.cjs](backend/src/routes/support.cjs), [backend/src/services/support.cjs](backend/src/services/support.cjs) | API và lưu trữ tin nhắn chăm sóc khách hàng |
| [backend/src/services/categories.cjs](backend/src/services/categories.cjs) | Danh mục dùng chung cho trang chủ, menu và sản phẩm |
| [backend/src/services/home-sections.cjs](backend/src/services/home-sections.cjs) | Cấu hình và danh sách sản phẩm cho ba mục trang chủ |
| [backend/src/services/shopping-guides.cjs](backend/src/services/shopping-guides.cjs) | Cấu hình hai video hướng dẫn mua và mở hàng |
| [backend/src/db/database.cjs](backend/src/db/database.cjs) | Schema, nâng cấp cấu trúc và dữ liệu mẫu |
| [backend/src/services/](backend/src/services/) | Xử lý đơn, ảnh, quảng cáo và email |
| [backend/src/utils/](backend/src/utils/) | Lọc đơn và xuất CSV |
| [backend/scripts/](backend/scripts/) | Tạo admin và xem đơn bằng Terminal |
| [backend/config/](backend/config/) | Đường dẫn dữ liệu và mẫu cấu hình |
| [backend/cloudflare/](backend/cloudflare/) | Entry point Workers, SQLite, phiên đăng nhập và ảnh trực tuyến |
| [backend/wrangler.jsonc](backend/wrangler.jsonc) | Cấu hình triển khai Cloudflare |
| [backend/server.cjs](backend/server.cjs) | Điểm chạy cho `npm.cmd start` |

### Chỉnh sửa giao diện

| Mục cần sửa | Tệp |
| --- | --- |
| Màu sắc, header, menu và banner hai bên | [style.css](backend/public/style.css) |
| Thẻ tiện ích và thanh số đã bán trên thẻ sản phẩm | [storefront-widgets.css](backend/public/storefront-widgets.css), [product-cards.css](backend/public/product-cards.css) |
| Biểu tượng, chữ nhấn và banner trang trí ba mục sản phẩm | [section-decorations.css](backend/public/section-decorations.css) |
| Hiệu ứng thêm sản phẩm vào giỏ hàng | [cart-feedback.js](backend/public/cart-feedback.js), [cart-feedback.css](backend/public/cart-feedback.css) |
| Trang thông tin từng sản phẩm | [chi-tiet-san-pham.html](backend/public/chi-tiet-san-pham.html), [product-detail.js](backend/public/product-detail.js), [product-detail.css](backend/public/product-detail.css) |
| Đánh giá sản phẩm | [product-reviews.js](backend/public/product-reviews.js), [product-reviews.css](backend/public/product-reviews.css), [product-reviews.cjs](backend/src/services/product-reviews.cjs) |
| Biểu tượng yêu thích dùng chung | [favorite-buttons.css](backend/public/favorite-buttons.css), [app.js](backend/public/app.js) |
| Biên tập ảnh bổ sung, mô tả và thông số sản phẩm | [admin-products.js](backend/public/admin-products.js), [admin-products.css](backend/public/admin-products.css) |
| Tìm kiếm, menu và hiển thị banner hai bên từ API | [header.js](backend/public/header.js) |
| Lời chào, avatar và menu tài khoản trên header | [account.js](backend/public/account.js), [account-menu.js](backend/public/account-menu.js), [account-header.css](backend/public/account-header.css) |
| Giao diện và thao tác cài đặt tài khoản cá nhân | [account-dashboard.js](backend/public/account-dashboard.js), [account-dashboard.css](backend/public/account-dashboard.css), [dang-nhap.html](backend/public/dang-nhap.html) |
| Điều hướng chung tài khoản, giỏ hàng và đơn hàng | [account-workspace.js](backend/public/account-workspace.js), [account-workspace.css](backend/public/account-workspace.css) |
| Giỏ hàng và bước xác nhận mua hàng | [account-cart.html](backend/public/account-cart.html), [account-cart.css](backend/public/account-cart.css), [app.js](backend/public/app.js) |
| Lịch sử đơn hàng và tiến trình xử lý | [account-orders.html](backend/public/account-orders.html), [order-history.js](backend/public/order-history.js), [account-orders.css](backend/public/account-orders.css) |
| Tra cứu lịch sử trạng thái bằng mã đơn và số điện thoại | [tra-cuu.html](backend/public/tra-cuu.html), [tracking.js](backend/public/tracking.js), [tracking-page.css](backend/public/tracking-page.css) |
| Trang danh mục và sản phẩm theo danh mục | [danh-muc.html](backend/public/danh-muc.html), [catalog-page.css](backend/public/catalog-page.css), [catalog-page.js](backend/public/catalog-page.js) |
| Tiêu đề chuyển sắc, biểu tượng và trang trí đầu trang danh mục | [catalog-decorations.css](backend/public/catalog-decorations.css) |
| Giao diện làm mới: đầu trang chủ có ảnh sản phẩm, màu tiêu đề thống nhất, thẻ sản phẩm, trang chi tiết trên điện thoại, chân trang có logo, đầu trang danh mục gọn | [modern-refresh.css](backend/public/modern-refresh.css) |
| Tỷ lệ giao diện cửa hàng 125% và header gọn | [storefront-scale.css](backend/public/storefront-scale.css), [compact-header.css](backend/public/compact-header.css) |
| Danh mục nổi bật, menu và dữ liệu danh mục dùng chung | [catalog-categories.js](backend/public/catalog-categories.js), [catalog-categories.css](backend/public/catalog-categories.css) |
| Quản lý danh mục trong trang admin | [admin-categories.js](backend/public/admin-categories.js), [admin-categories.css](backend/public/admin-categories.css) |
| Quản lý ba mục sản phẩm trang chủ | [admin-home-sections.js](backend/public/admin-home-sections.js), [admin-home-sections.css](backend/public/admin-home-sections.css) |
| Video hướng dẫn trên trang chủ và quản trị | [shopping-guides.js](backend/public/shopping-guides.js), [shopping-guides.css](backend/public/shopping-guides.css), [admin-shopping-guides.js](backend/public/admin-shopping-guides.js), [admin-shopping-guides.css](backend/public/admin-shopping-guides.css) |
| Ảnh logo dùng chung | [shop-logo.png](backend/public/assets/shop-logo.png) |
| Danh mục sản phẩm, giỏ hàng và đặt hàng | [app.js](backend/public/app.js) |
| Trình chiếu và trang trí quảng cáo trang chủ | [carousel.js](backend/public/carousel.js), [hero-decorations.css](backend/public/hero-decorations.css) |
| Bong bóng và cửa sổ chăm sóc khách hàng | [support-chat.js](backend/public/support-chat.js), [support-chat.css](backend/public/support-chat.css) |
| Trang CSKH và điều khoản sử dụng | [cskh.html](backend/public/cskh.html), [dieu-khoan.html](backend/public/dieu-khoan.html), [help-pages.css](backend/public/help-pages.css) |
| Đọc và trả lời tin nhắn trong quản trị | [admin-support.js](backend/public/admin-support.js), [admin-support.css](backend/public/admin-support.css) |
| Giao diện quản trị | [admin.html](backend/public/admin.html), [admin.js](backend/public/admin.js) |

Sau khi sửa giao diện, bấm **Ctrl + F5** trong trình duyệt để tải lại. Sau khi sửa mã backend hoặc biến môi trường, dừng và chạy lại máy chủ.

Ảnh [danh mục bàn chải](backend/public/assets/category-toothbrush.png) được tạo bằng công cụ imagegen tích hợp. [Prompt tạo ảnh](backend/public/assets/category-toothbrush.prompt.txt) được lưu cùng ảnh để có thể tạo lại theo cùng phong cách.

Năm ảnh minh họa danh mục mới được tạo bằng **image_gen tích hợp**, đồng bộ nền trắng và xanh bạc hà, không gắn thương hiệu. File ảnh và prompt được lưu trong repo:

| Danh mục | Ảnh minh họa |
| --- | --- |
| Nước súc miệng | [category-mouthwash-v1.png](backend/public/assets/category-mouthwash-v1.png) |
| Chỉ nha khoa | [category-dental-floss-v1.png](backend/public/assets/category-dental-floss-v1.png) |
| Kẹo ngậm | [category-lozenges-v1.png](backend/public/assets/category-lozenges-v1.png) |
| Xịt thơm miệng | [category-breath-spray-v1.png](backend/public/assets/category-breath-spray-v1.png) |
| Thuốc tẩy trắng răng | [category-whitening-v1.png](backend/public/assets/category-whitening-v1.png) |

Prompt đầy đủ: [nước súc miệng và tẩy trắng răng](backend/public/assets/oral-categories-two.prompts.txt), [chỉ nha khoa, kẹo ngậm và xịt thơm miệng](backend/public/assets/oral-categories-three.prompts.txt). Các ảnh minh họa cho nhóm hàng, không thay thế ảnh của từng sản phẩm thực tế.

Năm danh mục được thêm một lần khi backend khởi động sau cập nhật, gồm cả bản local và Cloudflare. Migration `oral-care-categories-v1` giữ danh mục trùng đường dẫn đang có, không ghi đè nội dung admin đã chỉnh và không tạo lại danh mục đã bị xóa ở những lần khởi động sau. Sản phẩm, giá và tồn kho hiện có được giữ nguyên; thêm sản phẩm bán cụ thể trong mục **Sản phẩm** của admin và chọn danh mục phù hợp.

Menu và **Danh mục nổi bật** cùng lấy danh sách từ `GET /api/categories`, tự cập nhật tên, ảnh, thứ tự và trạng thái ẩn/hiện sau khi tải lại trang. Danh mục đang ẩn không xuất hiện. Trên điện thoại, các tên danh mục nằm trong một hàng có thể vuốt ngang; trên máy tính, chúng xuống dòng trong vùng menu khi cần. Các ô danh mục trên trang chủ tự chia cột và mỗi ô mở đúng trang sản phẩm của nhóm đó.

Ba mục sản phẩm có bộ trang trí riêng: vương miện và tông coral cho **Bán chạy**, hộp quà và tông xanh dương cho **Mới nhất**, viên ngọc và tông xanh ngọc cho **Nổi bật**. Mỗi mục có dòng chữ nhấn, nhãn nhỏ và một banner 3D về kem đánh răng, bàn chải. Các banner được tạo bằng công cụ **image_gen tích hợp**, lưu tại [section-bestsellers-v1.png](backend/public/assets/section-bestsellers-v1.png), [section-new-arrivals-v1.png](backend/public/assets/section-new-arrivals-v1.png) và [section-featured-v1.png](backend/public/assets/section-featured-v1.png). [Bộ prompt](backend/public/assets/section-banners.prompts.txt) ghi đầy đủ cách tạo và kích thước ảnh. Chữ và liên kết trên banner dùng HTML để dễ đọc trên điện thoại; ảnh được tải khi cuộn tới và chỉ dùng để trang trí. Tiêu đề, mô tả, danh sách sản phẩm cùng trạng thái ẩn/hiện của từng mục vẫn chỉnh trong **Sản phẩm trang chủ** ở admin.

Header dùng nền xanh ngọc đậm, viền sáng và bóng đổ để tách khỏi nền trang trong cả chế độ sáng và tối. Thanh menu có nền xanh đậm riêng, cùng bo góc với header.

Trang chủ mở đầu bằng dòng chữ lớn **Sản phẩm nha khoa số 1 tại Mỹ** được căn giữa, với **số 1** được tô nền vàng bo góc. Phần mô tả nhỏ, màu dịu bên dưới là **Khám phá các mặt hàng nha khoa phù hợp với nhu cầu chăm sóc răng miệng hằng ngày.** Ngay dưới phần mở đầu là bốn lợi ích **Chọn theo nhu cầu**, **Thông tin rõ ràng**, **Thanh toán linh hoạt** và **Theo dõi đơn dễ dàng**, trình bày bằng biểu tượng tròn, tiêu đề đậm và mô tả ngắn; máy tính có bốn cột, màn hình hẹp chuyển thành hai cột. Nội dung này luôn hiển thị độc lập với quảng cáo do admin quản lý. Khung quảng cáo ngang được mở rộng sang hai bên trong vùng nội dung khả dụng, vẫn chừa lề trên điện thoại và tránh hai banner cố định. Mỗi khu vực có nền kéo hết bề ngang trang, xen kẽ nền trắng và xanh nhạt, cùng đường phân cách mảnh; nội dung vẫn giữ lề phù hợp khi có banner hai bên và tự điều chỉnh theo chế độ sáng/tối. Ba mục sản phẩm không có khung bao ngoài; từng thẻ sản phẩm vẫn có viền riêng. Tiêu đề các mục dùng chữ in hoa lớn và gạch ngắn phía dưới; bán chạy dùng màu đỏ, mới nhất màu xanh dương, nổi bật màu xanh ngọc, tự điều chỉnh theo chế độ sáng/tối. **Danh mục nổi bật** có nền xanh chuyển sắc, thẻ nhỏ bo góc, ảnh tròn và tên căn giữa; danh mục vẫn được quản lý tại trang quản trị. Kiểu trình bày này được giới hạn ở trang chủ trong [home-sections.css](backend/public/home-sections.css).

[modern-refresh.css](backend/public/modern-refresh.css) được nạp sau cùng trên các trang cửa hàng và ghi đè một số điểm ở trên. Phần mở đầu trang chủ chia hai cột: bên trái là nhãn **Hàng Mỹ chính hãng**, tiêu đề, mô tả cùng hai nút **Mua ngay** và **Xem ưu đãi**; bên phải là ba ảnh sản phẩm Crest xếp chồng. Trên điện thoại, ảnh nằm dưới phần chữ. Bốn lợi ích thu gọn thành một dải ngang có biểu tượng nhỏ; điện thoại chỉ hiện tiêu đề lợi ích. Tiêu đề các mục, quảng cáo đầu trang và trang danh mục dùng chung tông xanh của cửa hàng, chữ thường, không còn màu đỏ, xanh dương hay tím riêng. Khi chỉ có một danh mục đang hiển thị, khu **Danh mục nổi bật** được ẩn vì trùng với menu. Các mục sản phẩm trống (ví dụ **Sản phẩm bán chạy** khi chưa có đơn hoàn thành) hoặc hiện đúng cùng nhóm sản phẩm với một mục phía trên được ẩn khi cửa hàng đã có sản phẩm. Chân trang có logo cửa hàng; dòng cuối chừa chỗ cho nút trò chuyện.

Quảng cáo đầu trang có ba kiểu trang trí luân phiên với biểu tượng răng, chiếc lá và trái tim, cùng nhãn mở đầu, hai dòng gợi ý nhỏ và nhãn chú thích cạnh ảnh; dấu sao trang trí ở góc dưới bên phải đã được bỏ. Hình ảnh, tiêu đề, mô tả và nút chính vẫn lấy từ phần **Quảng cáo** của admin. Các nút chấm nằm ở hàng riêng để không che ảnh hoặc chữ; nút mũi tên và lịch chuyển tự động 4 giây giữ nguyên. Phần trang trí tự co giãn theo màn hình và hỗ trợ chế độ sáng/tối.

**Danh mục nổi bật** nằm ngay sau quảng cáo đầu trang, phía trên **Sản phẩm bán chạy**, **Sản phẩm mới nhất** và **Sản phẩm nổi bật**. Mặc định, mỗi mục sản phẩm hiển thị tối đa 4 sản phẩm theo chế độ tự động. Bán chạy xếp theo tổng số lượng trong các đơn đã **Hoàn thành** và chỉ hiển thị sản phẩm đã có lượt mua thực tế; đơn mới, đang xử lý hoặc đã huỷ không được cộng. Nếu chưa có lượt mua hoàn thành, khu vực này được ẩn. Mới nhất lấy thứ tự sản phẩm vừa được thêm vào cửa hàng (ID giảm dần). Sản phẩm ngừng bán hoặc thuộc danh mục bị ẩn không xuất hiện. Cả ba khu vực bán chạy, mới nhất và nổi bật dùng chung thao tác thêm giỏ và bảo vệ tồn kho. Thẻ sản phẩm dùng thanh **Đã bán** nền xanh nhạt, dải đỏ–cam và biểu tượng ngọn lửa, hiển thị số lượng thực từ đơn hoàn thành và chỉ xuất hiện khi số này lớn hơn 0. Dải màu là trang trí, không biểu thị phần trăm tồn kho; số lượng tồn không còn hiện riêng trên thẻ. Bấm tên hoặc ảnh để xem thông tin chi tiết và chọn yêu thích tại đó.

Trên các thẻ sản phẩm ở trang chủ, ngọn lửa chuyển động nhẹ và thanh **Đã bán** có dải sáng chạy qua. Hiệu ứng không thay đổi số liệu và được tắt khi thiết bị bật chế độ giảm chuyển động. Trang chủ và danh mục hiển thị hàng **5 sao vàng nhỏ cùng điểm đánh giá** ngay dưới tên sản phẩm. Sao được tô theo điểm trung bình thực tế, kể cả phần thập phân; sản phẩm chưa có đánh giá không hiện hàng sao. Bấm hàng sao để mở phần đánh giá của sản phẩm. Các thẻ không còn ngôi sao lớn ở góc phải hoặc nút trái tim trên ảnh. API `GET /api/products` cung cấp `reviewCount` và `ratingAverage`, giá trị trung bình là `null` khi chưa có đánh giá.

Trong trang quản trị, mở **Sản phẩm trang chủ** để quản lý riêng ba mục trên:

1. Chọn mục cần sửa, nhập tiêu đề, mô tả, số sản phẩm hiển thị (1–12) và bật/tắt hiển thị.
2. Chọn **Tự động** để dùng quy tắc mặc định, hoặc **Tự chọn** để quản lý danh sách riêng. Chế độ tự chọn cho phép thêm tối đa 12 sản phẩm, dùng **Sửa** để thay sản phẩm, nút lên/xuống để đổi thứ tự và **Xoá khỏi mục** để gỡ một sản phẩm. Chỉ số lượng đầu danh sách theo giới hạn đã chọn được hiển thị.
3. Bấm **Lưu mục**, sau đó tải lại trang chủ để xem kết quả. Danh sách tự chọn được giữ khi chuyển qua chế độ tự động. Xoá hết danh sách tự chọn sẽ để mục trống, không tự bổ sung sản phẩm.

Gỡ sản phẩm khỏi mục trang chủ không xoá sản phẩm trong kho hay các mục khác. Số đã bán luôn lấy từ đơn hoàn thành, kể cả khi admin tự chọn sản phẩm. Nếu có người khác chỉnh cùng mục, giao diện giữ bản đang sửa và yêu cầu tải lại trước khi lưu tiếp. Cấu hình được lưu trong bảng `home_sections`, tự khởi tạo khi cập nhật phiên bản; khởi động lại không ghi đè các thay đổi đã lưu. Nếu chưa tải được cấu hình, trang chủ có thông báo và nút thử lại thay vì hiển thị danh sách cũ.

Giữa **Sản phẩm nổi bật** và **Câu hỏi thường gặp** là hai mục **Hướng dẫn mua hàng** và **Hướng dẫn quay video mở hàng**, mỗi mục có khung video và ba bước tham khảo. Máy tính hiển thị hai cột, điện thoại xếp dọc. Khi chưa thêm video, khung video được ẩn và chỉ còn ba bước hướng dẫn; không có video minh họa được tự động chèn vào.

Để chèn video, đăng nhập quản trị và mở **Video hướng dẫn**. Dán link YouTube hoặc đường dẫn trực tiếp tới tệp **MP4 qua HTTPS** vào mục tương ứng, rồi bấm **Lưu video**. Tải lại trang chủ để xem kết quả. Không dán mã iframe; link trang chia sẻ Google Drive hoặc đường dẫn tệp trên máy chưa phải link MP4 trực tiếp. Để gỡ, xóa nội dung ô link rồi lưu lại. Video YouTube được nhúng qua `youtube-nocookie.com`; video MP4 dùng trình phát có điều khiển. Video chỉ tải sau khi khách bấm xem và không tự động phát. Khi trình phát không hoạt động, khách có thể dùng **Mở video gốc**.

Hai link được lưu riêng trong bảng `shopping_guides`, tự khởi tạo khi cập nhật và giữ nguyên khi triển khai lại. API công khai là `GET /api/shopping-guides`; quản trị dùng `GET /api/admin/shopping-guides` và `PUT /api/admin/shopping-guides/:key` với `key` là `buying` hoặc `unboxing`, nội dung `{videoUrl, revision}`. Nếu có người sửa cùng video, giao diện giữ bản đang nhập và yêu cầu tải lại trước khi lưu tiếp. Chưa có chức năng tải trực tiếp tệp video lên máy chủ.

Trên điện thoại, header sắp xếp logo, tài khoản, giỏ hàng và nút đổi giao diện ở hàng đầu. Ô tìm kiếm nằm ở hàng riêng, tiếp theo là nút **Danh mục** với biểu tượng menu và mũi tên. Bấm chữ để mở trang danh mục, bấm mũi tên để chọn nhanh một danh mục. Mặt trăng/mặt trời đổi giao diện sáng/tối.

Liên kết **Tra cứu đơn hàng** trên hàng thao tác của header và **Đơn hàng của tôi** trên thanh menu ngang đang được tạm ẩn. Có thể mở **Đơn hàng** trong menu tài khoản hoặc thanh bên, và mở **Tra cứu đơn hàng** từ cuối trang.

## Kiểm tra nhanh và xử lý lỗi

Mở hai API sau để kiểm tra bản demo trực tuyến trả dữ liệu.

- [Danh sách sản phẩm](https://web-kem-danh-rang.buithienductrung1707.workers.dev/api/products)
- [Quảng cáo đầu trang](https://web-kem-danh-rang.buithienductrung1707.workers.dev/api/banners)

| Hiện tượng | Cách xử lý |
| --- | --- |
| `npm.ps1 cannot be loaded` | Dùng các lệnh `npm.cmd ci` và `npm.cmd start` như hướng dẫn. |
| Lỗi liên quan `node:sqlite` hoặc `Database is not a constructor` | Kiểm tra `node --version` và dùng phiên bản Node.js 26.13.1 đã được kiểm tra với dự án. |
| `Cannot find module` | Vào thư mục [backend/](backend/) và chạy `npm.cmd ci`. |
| `EADDRINUSE` ở cổng 3000 | Tìm Terminal đang chạy website, bấm Ctrl + C để dừng lần chạy đó, rồi khởi động lại. |
| Giao diện vẫn hiển thị bản cũ | Bấm Ctrl + F5 trong trình duyệt. |
| Thông báo email chưa sẵn sàng | Điền cấu hình SMTP và chạy bằng `node --env-file=smtp.env server.cjs`. |
| Trang local yêu cầu đăng nhập lại sau khi khởi động máy chủ | Đăng nhập lại. Phiên local được lưu trong bộ nhớ tiến trình và có thời hạn tối đa 8 giờ. Phiên trên Cloudflare được lưu cùng dữ liệu trực tuyến. |

Trong [package.json](backend/package.json), lệnh `npm.cmd test` hiện được cấu hình trả thông báo `Error: no test specified`. Có thể dùng kiểm tra API và thao tác thử trên giao diện theo các mục trên để kiểm tra bản cài đặt.

## Cập nhật bản demo Cloudflare

Chạy các lệnh sau từ thư mục [backend/](backend/). Lệnh đăng nhập mở trình duyệt để bạn cấp quyền cho Wrangler sử dụng tài khoản Cloudflare của mình.

```powershell
npm.cmd ci
npx.cmd wrangler login
npm.cmd run deploy
```

Đích triển khai được khai báo trong [wrangler.jsonc](backend/wrangler.jsonc). Build tự tạo snapshot từ [shop.sqlite](backend/shop.sqlite) trong thư mục tạm `.cloudflare`, sau đó tải mã backend và ảnh giao diện lên Cloudflare. Snapshot dùng để khởi tạo database trực tuyến ở lần đầu.

Để thử môi trường Workers trên máy trước khi triển khai, dùng lệnh sau rồi mở địa chỉ Wrangler hiển thị.

```powershell
npm.cmd run dev:cloudflare
```

Phần sao lưu SQLite và ảnh ở trên áp dụng cho bản chạy local. Với dữ liệu trực tuyến, dùng mục Durable Objects trong Cloudflare để quản lý database và khả năng khôi phục được cung cấp cho gói hiện tại.

Giữ nguyên tên Worker, binding `SHOP_BACKEND`, tên class `ShopBackend` và tên instance `storefront` khi cập nhật để tiếp tục truy cập đúng database. Gói miễn phí có hạn mức sử dụng, phù hợp cho bản demo ít người truy cập. Xem [hạn mức Workers](https://developers.cloudflare.com/workers/platform/limits/) và [hạn mức Durable Objects](https://developers.cloudflare.com/durable-objects/platform/pricing/).

Khi dùng `npm.cmd start`, website vẫn chạy trên máy cá nhân tại **127.0.0.1, cổng 3000** qua [src/server.cjs](backend/src/server.cjs).
