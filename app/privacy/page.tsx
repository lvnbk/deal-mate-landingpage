import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Chính sách bảo mật',
  description: `Chính sách bảo mật của ${site.name} — dữ liệu chúng tôi thu thập và cách sử dụng.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Chính sách bảo mật">
      <p>
        {site.name} (&ldquo;chúng tôi&rdquo;) tôn trọng quyền riêng tư của bạn.
        Chính sách này giải thích chúng tôi thu thập, sử dụng và bảo vệ thông
        tin gì khi bạn dùng ứng dụng {site.name}. Bằng việc sử dụng ứng dụng,
        bạn đồng ý với các thực hành được mô tả dưới đây.
      </p>

      <h2>1. Thông tin chúng tôi thu thập</h2>
      <p>
        {site.name} được thiết kế để dùng ngay mà{' '}
        <strong>không cần tạo tài khoản</strong>. Chúng tôi hạn chế tối đa dữ
        liệu thu thập:
      </p>
      <ul>
        <li>
          <strong>Mã thiết bị ẩn danh (device ID):</strong> một chuỗi ngẫu
          nhiên do ứng dụng tạo ra để lưu tuỳ chọn của bạn (nguồn và danh mục
          đang theo dõi). Không gắn với danh tính thật của bạn.
        </li>
        <li>
          <strong>Mã thông báo đẩy (push token):</strong> nếu bạn bật thông
          báo, chúng tôi lưu token do hệ điều hành cấp để gửi cảnh báo deal.
        </li>
        <li>
          <strong>Dữ liệu tương tác:</strong> lượt chạm vào deal được ghi nhận
          ở dạng tổng hợp, ẩn danh nhằm cải thiện chất lượng gợi ý.
        </li>
        <li>
          <strong>Dữ liệu kỹ thuật:</strong> loại thiết bị, phiên bản hệ điều
          hành và nhật ký lỗi cơ bản để khắc phục sự cố.
        </li>
        <li>
          <strong>Trạng thái mua hàng:</strong> nếu bạn mua gói gỡ quảng cáo,
          chúng tôi lưu trạng thái &ldquo;đã mua&rdquo; gắn với mã thiết bị ẩn
          danh để mở khoá và khôi phục quyền không quảng cáo. Việc thanh toán do
          App Store (Apple) hoặc Google Play xử lý; chúng tôi{' '}
          <strong>không</strong> nhận hay lưu số thẻ của bạn.
        </li>
      </ul>
      <p>
        Chúng tôi <strong>không</strong> thu thập tên, số điện thoại, email hay
        thông tin thẻ thanh toán của bạn. Với gói gỡ quảng cáo mua trong ứng
        dụng, việc thanh toán được App Store hoặc Google Play xử lý theo chính
        sách của họ — chúng tôi chỉ nhận thông tin xác nhận giao dịch (không kèm
        số thẻ). Mọi giao dịch mua hàng với nhà bán lẻ vẫn diễn ra trên trang
        của họ, không phải trong {site.name}.
      </p>

      <h2>2. Cách chúng tôi sử dụng thông tin</h2>
      <ul>
        <li>Cung cấp và cá nhân hoá nội dung deal theo sở thích của bạn.</li>
        <li>Gửi thông báo về khuyến mãi mới (khi bạn cho phép).</li>
        <li>Phân tích ẩn danh để cải thiện tính năng và hiệu năng ứng dụng.</li>
        <li>Phát hiện, ngăn chặn sự cố kỹ thuật và lạm dụng.</li>
      </ul>

      <h2>3. Liên kết tiếp thị & bên thứ ba</h2>
      <p>
        {site.name} có thể tham gia các chương trình tiếp thị liên kết. Khi bạn
        chạm vào một deal, chúng tôi có thể chuyển bạn tới trang của nhà bán lẻ
        kèm mã liên kết. Nếu bạn mua hàng, chúng tôi có thể nhận hoa hồng —{' '}
        <strong>giá bạn trả không thay đổi</strong>. Việc mua bán và xử lý dữ
        liệu trên các trang đó tuân theo chính sách riêng của họ.
      </p>
      <p>
        Ứng dụng có thể sử dụng dịch vụ bên thứ ba như dịch vụ thông báo đẩy,
        nền tảng phân tích và mạng quảng cáo (ví dụ Google AdMob). Các dịch vụ
        này có thể thu thập số nhận dạng thiết bị theo chính sách của họ.
      </p>

      <h2>4. Mua hàng trong ứng dụng (In-App Purchase)</h2>
      <p>
        {site.name} cung cấp gói <strong>gỡ quảng cáo</strong> dưới dạng mua một
        lần trong ứng dụng. Giao dịch được xử lý hoàn toàn qua{' '}
        <strong>App Store của Apple</strong> hoặc{' '}
        <strong>Google Play của Google</strong>. Chúng tôi không thấy và không
        lưu thông tin thẻ, tài khoản thanh toán hay danh tính của bạn — các nền
        tảng này chỉ trả về cho chúng tôi biên nhận xác nhận rằng giao dịch đã
        thành công. Việc thu thập và xử lý dữ liệu thanh toán tuân theo chính
        sách bảo mật của Apple và Google.
      </p>

      <h2>5. Chia sẻ dữ liệu</h2>
      <p>
        Chúng tôi <strong>không bán</strong> dữ liệu cá nhân của bạn. Chúng tôi
        chỉ chia sẻ thông tin với các nhà cung cấp dịch vụ giúp vận hành ứng
        dụng (lưu trữ, thông báo, phân tích) hoặc khi pháp luật yêu cầu.
      </p>

      <h2>6. Lưu trữ & bảo mật</h2>
      <p>
        Dữ liệu được lưu trên hạ tầng đám mây an toàn và chỉ giữ trong thời gian
        cần thiết cho mục đích nêu trên. Chúng tôi áp dụng các biện pháp kỹ
        thuật hợp lý để bảo vệ thông tin, tuy nhiên không phương thức truyền tải
        nào là an toàn tuyệt đối.
      </p>

      <h2>7. Lựa chọn của bạn</h2>
      <ul>
        <li>Tắt thông báo bất cứ lúc nào trong cài đặt thiết bị.</li>
        <li>
          Xoá ứng dụng để dừng mọi việc thu thập dữ liệu; dữ liệu ẩn danh liên
          quan sẽ được xoá theo lịch dọn dẹp định kỳ.
        </li>
        <li>
          Yêu cầu xoá dữ liệu bằng cách liên hệ{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </li>
      </ul>

      <h2>8. Quyền riêng tư của trẻ em</h2>
      <p>
        {site.name} không hướng tới trẻ em dưới 13 tuổi và chúng tôi không cố ý
        thu thập dữ liệu từ trẻ em. Nếu bạn cho rằng chúng tôi vô tình làm vậy,
        vui lòng liên hệ để chúng tôi xoá thông tin.
      </p>

      <h2>9. Thay đổi chính sách</h2>
      <p>
        Chúng tôi có thể cập nhật chính sách này theo thời gian. Bản mới sẽ được
        đăng tại trang này kèm ngày &ldquo;Cập nhật lần cuối&rdquo; mới. Việc bạn
        tiếp tục sử dụng ứng dụng đồng nghĩa với việc chấp nhận thay đổi.
      </p>

      <h2>10. Liên hệ</h2>
      <p>
        Nếu có câu hỏi về chính sách bảo mật, hãy liên hệ:{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
