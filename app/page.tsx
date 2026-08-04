const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdPXyZPS6K90yPZbcNMMdKvVW9fnbI0NoqC9lgKszhkTjRE5Q/viewform?embedded=true";

const benefits = [
  ["Khí chất nền", "Nhận diện cách con tiếp nhận thế giới, phản ứng trước giới hạn và điều gì giúp con phát triển."],
  ["Tượng ý tên gọi", "Đọc hình ảnh, phẩm chất và kỳ vọng mà tên của con gợi lên trong đời sống hằng ngày."],
  ["Gợi ý giáo dục", "Chuyển tượng quẻ thành cách giao tiếp, kỷ luật, học tập và đồng hành có thể áp dụng ngay."],
];

const services = [
  ["01", "Quẻ mệnh từ ngày giờ sinh âm lịch", "Luận khí chất nền, điểm mạnh, mặt cần điều hòa, nhu cầu tâm lý, cách học, giao tiếp và kỷ luật phù hợp với con."],
  ["02", "Quẻ tên gọi của bé", "Luận tượng ý tên gọi, phẩm chất được khơi gợi, kỳ vọng vô thức từ gia đình và cách giúp tên gọi nâng đỡ con."],
];

const deliverables = [
  "Phép lập quẻ mệnh từ ngày, giờ sinh và phần giải thích rõ ràng",
  "Luận khí chất, nhu cầu tâm lý, cách học và phản ứng cảm xúc",
  "Luận riêng tượng ý tên gọi, không trộn lẫn với quẻ mệnh",
  "Đối chiếu tên gọi với khí chất nền: tương hỗ, bổ khuyết hay tạo sức căng",
  "Nguyên tắc giao tiếp, kỷ luật và những điều cha mẹ nên tránh",
  "Kế hoạch quan sát và đồng hành 30 ngày theo độ tuổi",
  "Bản PDF trình bày trang trọng theo nhận diện Tử Vi Chi Đạo",
];

const faqs = [
  ["Đây có phải là một bản “phán mệnh” cho trẻ không?", "Không. Mai Hoa được dùng như một lăng kính tượng học để hình thành giả thuyết giáo dục. Quan sát thực tế của cha mẹ luôn là căn cứ quan trọng hơn."],
  ["Con còn nhỏ có luận được không?", "Có. Bản luận không định nghề hay đóng khung tính cách, mà tập trung vào khí chất, nhu cầu phát triển và cách cha mẹ tạo môi trường phù hợp."],
  ["Nếu tên gọi và quẻ mệnh không giống nhau thì sao?", "Đó chính là phần có giá trị: tên có thể nâng đỡ, bổ sung hoặc tạo kỳ vọng khiến con căng. Bản luận sẽ chỉ ra cách điều hòa bằng hành vi giáo dục."],
  ["Kết quả được nhận dưới hình thức nào?", "Cha mẹ nhận một hồ sơ PDF có cấu trúc rõ ràng, dễ đọc lại và dùng như tài liệu quan sát con trong đời sống."],
];

export default function Home() {
  return (
    <main>
      <nav className="nav shell" aria-label="Điều hướng chính">
        <a className="brand" href="#top"><img src="/logo-round.png" alt="Logo Tử Vi Chi Đạo" /><span>TỬ VI CHI ĐẠO<small>Thấu hiểu để đồng hành</small></span></a>
        <a className="navCta" href="#dang-ky">Đăng ký cho con</a>
      </nav>

      <section className="hero" id="top">
        <div className="shell heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">Dịch vụ luận quẻ Mai Hoa Dịch Số dành cho trẻ</p>
            <h1>Quẻ mệnh &amp; Quẻ tên gọi của bé</h1>
            <p className="heroPromise">Gợi ý giáo dục dành riêng cho cha mẹ</p>
            <p className="lead">Từ <strong>ngày, giờ, tháng, năm sinh âm lịch</strong> và <strong>tượng ý tên gọi</strong>, bản luận giúp cha mẹ nhận diện khí chất, nhu cầu tâm lý và cách đồng hành phù hợp với con.</p>
            <div className="priceLine"><strong>99.000đ</strong><span>/ trọn bộ trong 01 báo cáo PDF</span><b>15–18 trang</b></div>
            <div className="heroActions"><a className="button primary" href="#dang-ky">Đăng ký luận cho con</a><a className="textLink" href="#ban-mau">Xem bản luận mẫu ↓</a></div>
            <p className="micro">Quẻ mệnh + Quẻ tên trong cùng một báo cáo · Không đóng khung số phận · Ưu tiên quan sát thực tế</p>
          </div>
          <div className="heroBanner" aria-label="Dịch vụ luận quẻ Mai Hoa Dịch Số cho trẻ">
            <img src="/logo-round.png" alt="Tử Vi Chi Đạo" />
            <p>THẤU HIỂU CON</p><h2>MAI HOA DỊCH SỐ</h2>
            <div className="bannerServices"><span>QUẺ MỆNH</span><i>+</i><span>QUẺ TÊN GỌI</span></div>
            <small>Gợi ý giáo dục theo khí chất riêng</small>
            <div className="bannerPrice"><b>99K</b><span>TRỌN BỘ 01 PDF<br/>15–18 TRANG</span></div>
          </div>
        </div>
      </section>

      <section className="serviceStrip shell" aria-label="Hai phần trong cùng một báo cáo luận quẻ">
        {services.map(([number, title, text]) => <article key={title}><span>{number}</span><div><h2>{title}</h2><p>{text}</p><b>Một phần của gói trọn bộ 99.000đ</b></div></article>)}
      </section>

      <section className="problem shell section">
        <div><p className="eyebrow">Điều cha mẹ thường băn khoăn</p><h2>Vì sao cùng một cách dạy,<br/>mỗi đứa trẻ lại phản ứng khác nhau?</h2></div>
        <div className="problemText"><p>Có trẻ càng nhắc càng chống đối. Có trẻ im lặng nhưng giữ áp lực bên trong. Có trẻ rất thông minh khi hứng thú, nhưng khó bền bỉ khi việc trở nên lặp lại.</p><p>Đôi khi điều con cần không phải thêm lời khuyên, mà là <strong>một cách tiếp cận phù hợp với khí chất</strong>. Khi hiểu đúng, cha mẹ vẫn giữ nguyên tắc — nhưng không còn phải bước vào cuộc đấu quyền lực với con.</p></div>
      </section>

      <section className="soft section">
        <div className="shell"><p className="eyebrow center">Quẻ mệnh + Quẻ tên trong cùng một báo cáo</p><h2 className="center">Hai lớp quẻ · Một mục tiêu giáo dục</h2>
          <div className="cards">{benefits.map(([title, text], i) => <article className="card" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>

      <section className="section shell split">
        <div><p className="eyebrow">Cha mẹ nhận được gì?</p><h2>Một hồ sơ có chiều sâu,<br/>nhưng đủ thực tế để áp dụng.</h2><p className="sectionLead">Không dừng ở việc mô tả “con là người thế nào”. Mỗi nhận định đều được chuyển thành câu hỏi quan sát, cách giao tiếp và hành động đồng hành phù hợp.</p></div>
        <ul className="checklist">{deliverables.map(item => <li key={item}>{item}</li>)}</ul>
      </section>

      <section className="sample section" id="ban-mau">
        <div className="shell sampleGrid">
          <div className="sampleCover"><img src="/anh-vu-cover.png" alt="Trang bìa bản luận mẫu bé Anh Vũ" /></div>
          <div><p className="eyebrow">Bản luận mẫu thật</p><h2>Hồ sơ “Thấu Hiểu Con”<br/>của bé Anh Vũ</h2><p className="sectionLead">Bản mẫu 14 trang cho thấy đầy đủ cách lập quẻ, đọc khí chất, luận tượng ý tên, đối chiếu hai lớp thông tin và chuyển thành định hướng giáo dục 30 ngày.</p>
            <div className="sampleHighlights"><span>14 trang A4</span><span>Tiếng Việt dễ hiểu</span><span>Gợi ý theo độ tuổi</span></div>
            <div className="heroActions"><a className="button primary" href="/Thau-Hieu-Con-Be-Anh-Vu.pdf" target="_blank" rel="noreferrer">Mở bản luận mẫu PDF</a><a className="textLink" href="/Thau-Hieu-Con-Be-Anh-Vu.pdf" download>Tải về</a></div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <p className="eyebrow center">Giá trị cốt lõi</p><h2 className="center narrow">Không biến sự sáng dạ thành vai diễn con phải giữ.</h2>
        <div className="principles"><div><b>Từ hiếu thắng</b><span>thành có chí tiến thủ</span></div><div><b>Từ cố chấp</b><span>thành kiên định</span></div><div><b>Từ muốn chỉ huy</b><span>thành biết dẫn dắt</span></div><div><b>Từ sợ sai</b><span>thành biết học từ sai lầm</span></div></div>
      </section>

      <section className="faq section"><div className="shell"><p className="eyebrow center">Câu hỏi thường gặp</p><h2 className="center">Để cha mẹ an tâm trước khi đăng ký</h2><div className="faqList">{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>

      <section className="register section" id="dang-ky">
        <div className="shell registerIntro"><p className="eyebrow">Gói trọn bộ · 99.000đ</p><h2>Quẻ mệnh + Quẻ tên gọi<br/>trong cùng 01 báo cáo cho con</h2><p>Cha mẹ nhận một file PDF dài 15–18 trang. Vui lòng ghi chính xác ngày giờ sinh âm lịch và tên gọi của bé; Tử Vi Chi Đạo sẽ lập hai lớp quẻ độc lập, đối chiếu và chuyển kết quả thành những gợi ý giáo dục dễ áp dụng.</p></div>
        <div className="formWrap shell"><iframe src={formUrl} title="Form đăng ký luận quẻ cho con" loading="lazy">Đang tải biểu mẫu…</iframe><p>Nếu biểu mẫu không hiển thị, <a href="https://forms.gle/wAG16HteAwmZ5cBr8" target="_blank" rel="noreferrer">mở form tại đây</a>.</p></div>
      </section>

      <footer><div className="shell footerGrid"><div className="brand light"><img src="/logo-round.png" alt="" /><span>TỬ VI CHI ĐẠO<small>Thấu hiểu · Khách quan · Đồng hành</small></span></div><p>Mai Hoa Dịch Số được sử dụng như một hệ quy chiếu tượng học; không thay thế đánh giá y tế, tâm lý hay giáo dục chuyên môn.</p><a href="#top">Trở về đầu trang ↑</a></div></footer>
    </main>
  );
}
