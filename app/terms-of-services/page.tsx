import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Điều khoản dịch vụ',
  description: `Điều khoản dịch vụ khi sử dụng ứng dụng ${site.name}.`,
};

export default function TermsPage() {
  return (
    <LegalPage title="Điều khoản dịch vụ">
      <p>
        Chào mừng bạn đến với {site.name}. Khi tải xuống hoặc sử dụng ứng dụng,
        bạn đồng ý với các điều khoản dưới đây. Vui lòng đọc kỹ. Nếu không đồng
        ý, xin đừng sử dụng ứng dụng.
      </p>

      <h2>1. Về dịch vụ</h2>
      <p>
        {site.name} là một ứng dụng <strong>tổng hợp và giới thiệu</strong> các
        chương trình khuyến mãi từ nhiều trang thương mại điện tử tại Việt Nam.
        Chúng tôi <strong>không</strong> bán hàng, không xử lý thanh toán và
        không phải là bên tham gia bất kỳ giao dịch nào giữa bạn và nhà bán lẻ.
      </p>

      <h2>2. Thông tin deal &amp; giá cả</h2>
      <p>
        Chúng tôi nỗ lực hiển thị thông tin chính xác và cập nhật, nhưng giá,
        tình trạng còn hàng và điều kiện khuyến mãi do <em>nhà bán lẻ</em> quy
        định và có thể thay đổi bất cứ lúc nào. {site.name} không bảo đảm rằng
        mọi thông tin luôn chính xác, đầy đủ hoặc còn hiệu lực. Hãy luôn kiểm
        tra lại giá và điều khoản trên trang của nhà bán lẻ trước khi mua.
      </p>

      <h2>3. Mua hàng tại nhà bán lẻ</h2>
      <p>
        Mọi giao dịch mua bán được thực hiện trực tiếp trên nền tảng của nhà bán
        lẻ và tuân theo điều khoản, chính sách đổi trả, bảo hành của họ. Mọi
        khiếu nại về sản phẩm, đơn hàng, giao nhận hay hoàn tiền phải được giải
        quyết với nhà bán lẻ tương ứng, không thuộc trách nhiệm của {site.name}.
      </p>

      <h2>4. Liên kết tiếp thị</h2>
      <p>
        Một số liên kết trong ứng dụng là liên kết tiếp thị (affiliate). Chúng
        tôi có thể nhận hoa hồng khi bạn mua hàng qua các liên kết này, nhưng
        điều đó không làm tăng giá bạn phải trả và không ảnh hưởng đến việc deal
        nào được hiển thị.
      </p>

      <h2>5. Sử dụng được phép</h2>
      <p>Khi dùng {site.name}, bạn đồng ý không:</p>
      <ul>
        <li>Sao chép, thu thập (scrape) hoặc phát tán lại nội dung của ứng dụng vì mục đích thương mại khi chưa được phép.</li>
        <li>Can thiệp, phá hoại hoặc cố truy cập trái phép vào hệ thống của chúng tôi.</li>
        <li>Sử dụng ứng dụng cho bất kỳ mục đích bất hợp pháp hoặc gây hại nào.</li>
      </ul>

      <h2>6. Sở hữu trí tuệ</h2>
      <p>
        Tên gọi, logo, giao diện và mã nguồn của {site.name} thuộc quyền sở hữu
        của chúng tôi. Tên thương hiệu, logo của các nhà bán lẻ thuộc về chủ sở
        hữu tương ứng và chỉ được dùng nhằm mục đích nhận diện nguồn deal.
      </p>

      <h2>7. Miễn trừ trách nhiệm</h2>
      <p>
        Ứng dụng được cung cấp &ldquo;nguyên trạng&rdquo; và &ldquo;theo khả
        năng sẵn có&rdquo;, không kèm bảo đảm dưới bất kỳ hình thức nào. Trong
        phạm vi pháp luật cho phép, {site.name} không chịu trách nhiệm cho bất
        kỳ thiệt hại trực tiếp hay gián tiếp nào phát sinh từ việc bạn sử dụng
        ứng dụng hoặc từ giao dịch với nhà bán lẻ bên thứ ba.
      </p>

      <h2>8. Thay đổi &amp; tạm ngừng dịch vụ</h2>
      <p>
        Chúng tôi có thể cập nhật, thay đổi hoặc ngừng cung cấp một phần hay
        toàn bộ ứng dụng bất cứ lúc nào mà không cần báo trước.
      </p>

      <h2>9. Cập nhật điều khoản</h2>
      <p>
        Chúng tôi có thể sửa đổi các điều khoản này. Bản cập nhật sẽ được đăng
        tại trang này. Việc bạn tiếp tục sử dụng ứng dụng sau khi thay đổi đồng
        nghĩa với việc chấp nhận điều khoản mới.
      </p>

      <h2>10. Liên hệ</h2>
      <p>
        Mọi thắc mắc về điều khoản dịch vụ, vui lòng liên hệ:{' '}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
