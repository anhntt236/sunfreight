/**
 * JCI HANOI 10TH ANNIVERSARY — THE LEGACY JOURNEY
 * ------------------------------------------------
 * Toàn bộ nội dung có thể thay đổi (ngày, giá vé, agenda, số liệu,
 * testimonials, logo đối tác, FAQ, contact, trạng thái đăng ký...)
 * được gom về MỘT nơi duy nhất trong file này.
 *
 * Không cần sửa index.html / script.js để cập nhật nội dung —
 * chỉ cần sửa các giá trị dưới đây rồi lưu lại.
 *
 * ⚠️ NHỮNG MỤC CÓ GHI "// TODO BTC" LÀ NHỮNG THÔNG TIN CHƯA CHỐT,
 * CẦN BAN TỔ CHỨC XÁC NHẬN TRƯỚC KHI PUBLISH CHÍNH THỨC.
 */

window.JCI_CONTENT = {
  event: {
    name: 'JCI Hanoi 10th Anniversary Celebration',
    dateLabel: '15.10.2026',
    dateISO: '2026-10-15',
    location: 'Hà Nội', // TODO BTC: venue chi tiết
    venueDetail: 'Địa điểm chi tiết sẽ được BTC cập nhật sớm', // TODO BTC
    registrationDeadline: '', // TODO BTC: hạn đăng ký, VD "30.09.2026"
    // 'open' | 'closed' | 'soldout'
    registrationStatus: 'open',
  },

  // ============ SECTION 01 — HERO ============
  hero: {
    eyebrow: 'JCI HANOI 10TH ANNIVERSARY',
    headline: 'THE LEGACY JOURNEY',
    subheadline: '10 YEARS. ONE LEGACY.',
    paragraphs: [
      'Có những hành trình được bắt đầu bởi một tổ chức. Nhưng một di sản chỉ được tạo nên bởi những con người cùng đồng hành.',
      'Trong 10 năm qua, JCI Hanoi đã có cơ hội gặp gỡ, kết nối và cùng tạo nên những dấu ấn với nhiều thế hệ thành viên, các chi hội bạn, đối tác, doanh nghiệp và cộng đồng lãnh đạo trẻ.',
    ],
    lines: ['Mỗi cuộc gặp gỡ.', 'Mỗi dự án cùng thực hiện.', 'Mỗi mối quan hệ được xây dựng.', 'Đều là một phần của Legacy JCI Hanoi.'],
    closingParagraphs: [
      'Ngày 15.10.2026, chúng ta gặp lại nhau tại Hà Nội.',
      'Không chỉ để nhìn lại 10 năm đã qua. Mà để hội ngộ những con người đã cùng tạo nên hành trình ấy — và cùng viết tiếp chương tiếp theo.',
    ],
    keyStatement: ['YOU ARE NOT JUST INVITED TO CELEBRATE THE LEGACY.', 'YOU ARE PART OF IT.'],
    meta: '15.10.2026 · HÀ NỘI',
    ctaPrimary: 'ĐĂNG KÝ THAM DỰ',
    ctaSecondary: 'KHÁM PHÁ HÀNH TRÌNH',
  },

  // ============ SECTION 02 — THE LEGACY STORY ============
  legacy: {
    eyebrow: 'THE LEGACY STORY',
    blockA: {
      headline: 'WHAT IS OUR LEGACY?',
      body: [
        'Di sản của JCI Hanoi không chỉ nằm trong những dự án đã thực hiện, những dấu mốc đã đạt được hay những nhiệm kỳ đã đi qua.',
        'Di sản ấy nằm trong những con người đã gặp nhau trên hành trình này.',
      ],
      list: [
        'Là những thế hệ đã xây dựng JCI Hanoi.',
        'Là những chapter bạn đã cùng hợp tác và đồng hành.',
        'Là những đối tác đã cùng tin tưởng và tạo ra impact.',
        'Là những tình bạn được hình thành từ JCI.',
        'Và là những người sẽ tiếp tục bước vào hành trình từ hôm nay.',
      ],
      closingTitle: 'MANY PEOPLE. MANY STORIES. ONE LEGACY.',
      closingBody: 'Một Legacy không thuộc về riêng một tổ chức. Nó thuộc về tất cả những người đã cùng tạo nên nó.',
    },
    // Block B — 10 Years at a Glance. TODO BTC: verify số liệu chính thức trước go-live.
    stats: [
      { value: '10', label: 'YEARS OF LEGACY' },
      { value: '90+', label: 'ACTIVE MEMBERS' },
      { value: '9+', label: 'GENERATIONS OF LEADERS' },
      { value: '4', label: 'COMMUNITY PROJECTS' },
      { value: 'X+', label: 'PARTNERSHIPS & CONNECTIONS' }, // TODO BTC: chốt số liệu
    ],
    // Block C — Past / Present / Future
    journey: [
      { tag: 'PAST', title: 'THOSE WHO BUILT', body: 'Những người đặt nền móng.' },
      { tag: 'PRESENT', title: 'THOSE WHO CREATE', body: 'Những người đang tiếp tục tạo impact.' },
      { tag: 'FUTURE', title: 'THOSE WHO CONTINUE', body: 'Những người sẽ viết chương tiếp theo.' },
    ],
    journeyClosing: 'DIFFERENT GENERATIONS. DIFFERENT STORIES. ONE LEGACY.',
  },

  // ============ SECTION 03 — WHY YOU SHOULD BE THERE ============
  whyJoin: {
    headline: 'THIS IS WHERE THE LEGACY COMES TOGETHER.',
    subtitle: 'Một ngày hiếm hoi khi những con người của 10 năm cùng gặp lại tại một nơi.',
    reasons: [
      {
        number: '01',
        tag: 'RECONNECT',
        title: 'GẶP LẠI',
        body: 'Những người bạn JCI, những chapter từng đồng hành, những cộng sự và những mối quan hệ đã được xây dựng trong nhiều năm.',
      },
      {
        number: '02',
        tag: 'CONNECT',
        title: 'TẠO NHỮNG KẾT NỐI MỚI',
        body: 'Gặp gỡ doanh nhân, founders, thành viên JCI và cộng đồng lãnh đạo trẻ đến từ nhiều lĩnh vực. Một cuộc gặp hôm nay có thể trở thành một mối quan hệ dài hạn ngày mai.',
      },
      {
        number: '03',
        tag: 'CELEBRATE',
        title: 'CÓ MẶT TRONG MỘT CỘT MỐC CHỈ XẢY RA MỘT LẦN',
        body: 'Sinh nhật 10 năm đầu tiên của JCI Hanoi chỉ có một lần. Đó là khoảnh khắc đánh dấu sự chuyển giao sang chương tiếp theo.',
      },
      {
        number: '04',
        tag: 'CONTINUE',
        title: 'TRỞ THÀNH MỘT PHẦN CỦA CHƯƠNG TIẾP THEO',
        body: 'Legacy không kết thúc sau lễ kỷ niệm. Những mối quan hệ, ý tưởng và cơ hội tạo ra hôm đó sẽ tiếp tục viết nên hành trình mới.',
      },
    ],
    closing: [
      'IF YOU HAVE EVER BEEN PART OF OUR JOURNEY, THIS IS YOUR HOMECOMING.',
      'IF YOU ARE JOINING US FOR THE FIRST TIME, THIS IS WHERE YOUR STORY BEGINS.',
    ],
  },

  // ============ SECTION 04 — THE LEGACY JOURNEY (AGENDA) ============
  agenda: {
    headline: 'ONE DAY. ONE JOURNEY.',
    subheadline: '15 OCTOBER 2026', // TODO BTC: giờ cụ thể từng mốc
    items: [
      {
        number: '01',
        tag: 'ARRIVE',
        title: 'WELCOME TO THE LEGACY JOURNEY',
        body: 'Tiếp đón khách tham dự và mở đầu hành trình kết nối.',
        time: '', // TODO BTC
      },
      {
        number: '02',
        tag: 'CONNECT',
        title: 'LEGACY CONNECTIONS',
        body: 'Business Matching dành cho cộng đồng doanh nhân, JCI Members, đối tác và khách tham dự — không gian để tìm kiếm những kết nối, cơ hội và mối quan hệ hợp tác mới.',
        time: '',
      },
      {
        number: '03',
        tag: 'CELEBRATE',
        title: 'THE LEGACY GALA · 10 YEARS. ONE LEGACY.',
        body: 'Tâm điểm của chương trình — hành trình nhìn lại 10 năm đầu tiên, tri ân những con người đã góp phần tạo nên JCI Hanoi và cùng mở ra chương tiếp theo.',
        time: '',
      },
      {
        number: '04',
        tag: 'CONTINUE',
        title: 'AFTER PARTY · THE JOURNEY CONTINUES.',
        body: 'Không gian giao lưu và bonding sau Gala. Khi phần nghi lễ khép lại, những câu chuyện và kết nối vẫn tiếp tục.',
        time: '',
      },
    ],
    passport: {
      title: 'YOUR LEGACY PASSPORT',
      body: 'Mỗi khách tham dự sẽ nhận một Legacy Passport khi check-in. Qua từng chapter của hành trình, bạn sẽ thu thập các dấu mộc.',
      finalStamp: 'YOU ARE NOW PART OF THE LEGACY.',
    },
  },

  // ============ SECTION 05 — ONE LEGACY. MANY STORIES. ============
  stories: {
    headline: 'ONE LEGACY. MANY STORIES.',
    subtitle: '10 năm được kể lại qua những con người đã cùng đi qua hành trình.',
    // TODO BTC: thay bằng ảnh thật + testimonial thật trước go-live. Tối đa 6 cards.
    testimonials: [
      {
        name: 'Nguyễn Văn A',
        title: 'Founding Member',
        org: 'JCI Hanoi',
        quote: 'JCI Hanoi không chỉ là nơi tôi bắt đầu. Đó là nơi tôi tìm thấy những người bạn đồng hành suốt 10 năm qua.',
        photo: '',
      },
      {
        name: 'Trần Thị B',
        title: 'JCI Hanoi Member',
        org: 'JCI Hanoi',
        quote: 'Mỗi dự án tôi tham gia ở đây đều để lại một dấu ấn. Đó là lý do tôi luôn quay lại.',
        photo: '',
      },
      {
        name: 'Lê Văn C',
        title: 'Member',
        org: 'Chi hội bạn',
        quote: 'JCI Hanoi luôn chào đón và đồng hành với các chi hội bạn bằng sự chân thành hiếm có.',
        photo: '',
      },
      {
        name: 'Phạm Thị D',
        title: 'Đối tác',
        org: 'Doanh nghiệp',
        quote: 'Sự đồng hành cùng JCI Hanoi mang lại giá trị thực chất, không chỉ là một lần tài trợ.',
        photo: '',
      },
      {
        name: 'Hoàng Văn E',
        title: 'Senator',
        org: 'JCI Vietnam',
        quote: '10 năm là một cột mốc đẹp. Nhưng điều đẹp hơn là những con người vẫn ở lại cùng nhau.',
        photo: '',
      },
      {
        name: 'Đỗ Thị F',
        title: 'Khách từng đồng hành',
        org: 'Cộng đồng lãnh đạo trẻ',
        quote: 'Tôi đến JCI Hanoi như một khách mời, và ở lại như một người bạn.',
        photo: '',
      },
    ],
    friendsTitle: 'FRIENDS ALONG THE JOURNEY',
    // TODO BTC: thay bằng logo thật (JCI Vietnam, các chi hội bạn, partners...)
    friendLogos: ['JCI VIETNAM', 'JCI HA NOI', 'JCI DA NANG', 'JCI HO CHI MINH CITY', 'PARTNER 01', 'PARTNER 02'],
  },

  // ============ SECTION 06 — TICKET & REGISTRATION ============
  registration: {
    headline: 'BE PART OF THE LEGACY.',
    subtitle: 'Xác nhận sự hiện diện của bạn tại cột mốc 10 năm JCI Hanoi.',
    note: 'Giá trên lấy theo bản nội dung hiện có và cần BTC xác nhận lần cuối trước khi publish.', // TODO BTC
    tickets: [
      {
        key: 'jci_member',
        label: 'JCI MEMBER',
        cta: 'ĐĂNG KÝ JCI MEMBER',
        items: [
          { key: 'legacy_connections', label: 'Legacy Connections', price: 0, priceLabel: 'FREE' },
          { key: 'legacy_gala', label: 'The Legacy Gala', price: 686000, priceLabel: '686,000 VND' },
          { key: 'after_party', label: 'After Party', price: 299000, priceLabel: '299,000 VND' },
        ],
      },
      {
        key: 'non_jci_member',
        label: 'NON-JCI MEMBER',
        cta: 'ĐĂNG KÝ THAM DỰ',
        items: [
          { key: 'legacy_connections', label: 'Legacy Connections', price: 299000, priceLabel: '299,000 VND' },
          { key: 'legacy_gala', label: 'The Legacy Gala', price: 868000, priceLabel: '868,000 VND' },
          { key: 'after_party', label: 'After Party', price: 299000, priceLabel: '299,000 VND' },
        ],
      },
    ],
  },

  // ============ SUCCESS STATE ============
  success: {
    title: 'WELCOME TO THE LEGACY JOURNEY.',
    body: 'Đăng ký của bạn đã được ghi nhận. Hẹn gặp bạn tại Hà Nội vào:',
    dateLabel: '15.10.2026',
    closing: 'YOUR JOURNEY STARTS HERE.',
    paymentCta: 'TIẾP TỤC THANH TOÁN', // TODO BTC: chỉ hiển thị khi có payment gateway thật
  },

  // ============ SECTION 07 — FAQ ============
  faq: [
    {
      q: 'Tôi không phải thành viên JCI có thể tham dự không?',
      a: 'Có. The Legacy Journey chào đón JCI Members, doanh nhân, đối tác, khách mời và những người quan tâm đến cộng đồng JCI.',
    },
    {
      q: 'Tôi có thể đăng ký riêng từng chương trình không?',
      a: 'Nội dung sẽ được cập nhật theo chính sách cuối cùng của BTC.', // TODO BTC
    },
    {
      q: 'Business Matching diễn ra như thế nào?',
      a: 'Legacy Connections là hoạt động kết nối giao thương nhằm tạo cơ hội gặp gỡ giữa JCI Members, doanh nhân, founders, đối tác và khách tham dự. Thông tin matching chi tiết sẽ được BTC gửi tới người đăng ký.',
    },
    {
      q: 'Dress code của Gala là gì?',
      a: 'BTC sẽ cập nhật dress code chính thức.', // TODO BTC
    },
    {
      q: 'Chính sách huỷ hoặc chuyển nhượng vé như thế nào?',
      a: 'BTC sẽ cập nhật chính sách trước khi mở đăng ký chính thức.', // TODO BTC
    },
    {
      q: 'Tôi cần liên hệ ai khi cần hỗ trợ?',
      a: 'Vui lòng liên hệ BTC qua thông tin ở cuối trang.',
    },
  ],

  // ============ CONTACT ============
  contact: {
    email: '', // TODO BTC
    phone: '', // TODO BTC
    fanpage: '', // TODO BTC
  },

  // ============ FINAL CTA ============
  finalCta: {
    eyebrow: 'THE LEGACY CONTINUES',
    headline: ['TEN YEARS BROUGHT US HERE.', 'THE NEXT CHAPTER STARTS ON 15.10.2026.'],
    body: [
      'Có những người đã ở đây từ những ngày đầu.',
      'Có những người đã gặp JCI Hanoi đâu đó trên hành trình.',
      'Và cũng có những người sẽ bước vào câu chuyện lần đầu tiên.',
      'Dù bạn đến từ đâu — luôn có một vị trí dành cho bạn trong Legacy này.',
    ],
    closing: ['THERE IS A PLACE FOR YOU IN THIS LEGACY.', '10 YEARS. ONE LEGACY.'],
    cta: 'TÔI SẼ CÓ MẶT',
  },

  nav: [
    { href: '#legacy', label: 'The Legacy' },
    { href: '#why-join', label: 'Why Join' },
    { href: '#agenda', label: 'Agenda' },
    { href: '#stories', label: 'Stories' },
    { href: '#registration', label: 'Tickets' },
    { href: '#faq', label: 'FAQ' },
  ],
};
