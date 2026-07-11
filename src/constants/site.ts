/**
 * ============================================================
 * SITE CONFIGURATION — EDIT THESE THREE VALUES FOR A NEW PROJECT
 * ============================================================
 * Everything else on the site (metadata, schema, copy) is derived
 * from these three inputs plus the content blocks below.
 */
export const PROJECT_NAME = "Lò đào tạo cựu sinh viên HUST";
export const PROJECT_SHORT_NAME = "HUST Residences";
export const LOCATION = "Quận Hai Bà Trưng, Hà Nội"; // TODO: replace with final address
export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3723.987!2d105.8430!3d21.0069!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDAwJzI1LjAiTiAxMDXCsDUwJzM1LjAiRQ!5e0!3m2!1svi!2s!4v1700000000000"; // TODO: replace with final Google Maps embed URL
export const GOOGLE_MAPS_LINK = "https://maps.google.com/?q=" + encodeURIComponent(LOCATION);

/** ------------------------------------------------------------
 * BRAND / ORGANIZATION
 * ------------------------------------------------------------ */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.hust-residences.vn";
export const DEVELOPER_NAME = "HUST Alumni Development Group";
export const HOTLINE = process.env.NEXT_PUBLIC_HOTLINE || "+84 24 3869 4242";
export const EMAIL = process.env.NEXT_PUBLIC_EMAIL || "hello@hust-residences.vn";
export const TAGLINE = "Nơi tri thức an cư";
export const META_DESCRIPTION = `${PROJECT_NAME} — tổ hợp căn hộ cao cấp tại ${LOCATION}, kết tinh từ tinh thần học thuật Bách Khoa và chuẩn sống thượng lưu đương đại.`;

/** ------------------------------------------------------------
 * NAVIGATION
 * ------------------------------------------------------------ */
export const NAV_LINKS = [
  { label: "Tổng quan", href: "#overview" },
  { label: "Vị trí", href: "#location" },
  { label: "Tiện ích", href: "#amenities" },
  { label: "Thư viện", href: "#gallery" },
  { label: "Mặt bằng", href: "#floor-plans" },
  { label: "Giá bán", href: "#pricing" },
  { label: "Hỏi đáp", href: "#faq" },
  { label: "Liên hệ", href: "#contact" },
] as const;

/** ------------------------------------------------------------
 * HERO
 * ------------------------------------------------------------ */
export const HERO = {
  eyebrow: "Bộ sưu tập căn hộ giới hạn",
  title: PROJECT_NAME,
  subtitle:
    "Một chốn an cư được kiến tạo từ di sản trí tuệ Bách Khoa — nơi kiến trúc, tiện nghi và cộng đồng hội tụ thành chuẩn mực sống mới tại " +
    LOCATION +
    ".",
  primaryCta: { label: "Đặt lịch tham quan", href: "#contact" },
  secondaryCta: { label: "Tải bảng giá", href: "#pricing" },
};

/** ------------------------------------------------------------
 * OVERVIEW
 * ------------------------------------------------------------ */
export const OVERVIEW_STATS = [
  { label: "Chủ đầu tư", value: DEVELOPER_NAME, icon: "Building2" },
  { label: "Vị trí", value: LOCATION, icon: "MapPin" },
  { label: "Quy mô", value: "2.8 ha", icon: "Ruler" },
  { label: "Số tòa tháp", value: "4 tòa", icon: "Building" },
  { label: "Loại hình", value: "1PN – Penthouse", icon: "LayoutGrid" },
  { label: "Bàn giao", value: "Quý IV, 2027", icon: "CalendarCheck2" },
];

export const OVERVIEW_INTRO = {
  eyebrow: "Tổng quan dự án",
  title: "Chuẩn sống được định hình bởi tư duy học thuật",
  body: `${PROJECT_NAME} là tổ hợp căn hộ cao cấp được phát triển bởi ${DEVELOPER_NAME}, quy tụ đội ngũ kiến trúc sư và cựu sinh viên Bách Khoa với khát vọng kiến tạo một không gian sống vừa tinh tế, vừa bền vững. Dự án tọa lạc tại ${LOCATION}, kết nối thuận tiện tới trung tâm hành chính, các trường đại học lớn và khu vực thương mại sầm uất của Hà Nội.`,
};

/** ------------------------------------------------------------
 * WHY CHOOSE
 * ------------------------------------------------------------ */
export const WHY_CHOOSE = [
  {
    icon: "GraduationCap",
    title: "Di sản trí tuệ",
    description:
      "Triết lý thiết kế lấy cảm hứng từ tinh thần nghiên cứu và cải tiến không ngừng của cộng đồng Bách Khoa.",
  },
  {
    icon: "Compass",
    title: "Vị trí chiến lược",
    description:
      "Kết nối trực tiếp tới các trục giao thông huyết mạch, chỉ 10 phút tới hồ Hoàn Kiếm và các trung tâm thương mại lớn.",
  },
  {
    icon: "Leaf",
    title: "Kiến trúc xanh",
    description:
      "40% diện tích dành cho cảnh quan, vườn trên cao và hệ thống lọc không khí tự nhiên giữa lòng thành phố.",
  },
  {
    icon: "ShieldCheck",
    title: "An ninh 24/7",
    description:
      "Hệ thống kiểm soát ra vào bằng nhận diện khuôn mặt, giám sát trung tâm và đội ngũ an ninh chuyên nghiệp.",
  },
  {
    icon: "Sparkles",
    title: "Nội thất tinh xảo",
    description:
      "Vật liệu nhập khẩu, tủ bếp gỗ tự nhiên và thiết bị vệ sinh cao cấp từ các thương hiệu châu Âu.",
  },
  {
    icon: "TrendingUp",
    title: "Giá trị đầu tư bền vững",
    description:
      "Tỷ suất khai thác cho thuê dự kiến 6–8%/năm nhờ vị trí trung tâm và nguồn cầu nhân sự tri thức cao.",
  },
] as const;

/** ------------------------------------------------------------
 * AMENITIES
 * ------------------------------------------------------------ */
export const AMENITIES = [
  { icon: "Waves", title: "Bể bơi vô cực", description: "Tầng 18, tầm nhìn toàn cảnh thành phố." },
  { icon: "Dumbbell", title: "Phòng gym & yoga", description: "Trang bị chuẩn quốc tế, huấn luyện viên riêng." },
  { icon: "TreePine", title: "Vườn thiền trên cao", description: "Không gian tĩnh tâm giữa lòng đô thị." },
  { icon: "BookOpen", title: "Thư viện cộng đồng", description: "Không gian đọc sách và làm việc yên tĩnh." },
  { icon: "Users", title: "Sảnh sự kiện đa năng", description: "Tổ chức hội thảo, gặp gỡ cộng đồng cư dân." },
  { icon: "Baby", title: "Khu vui chơi trẻ em", description: "Thiết kế an toàn, vật liệu thân thiện." },
  { icon: "Car", title: "Hầm đỗ xe thông minh", description: "Hệ thống dẫn đường tự động, sạc xe điện." },
  { icon: "UtensilsCrossed", title: "Khu ẩm thực cao cấp", description: "Nhà hàng, cà phê tuyển chọn tại khối đế." },
  { icon: "Sparkle", title: "Spa & chăm sóc sức khỏe", description: "Trị liệu, xông hơi và phòng nghỉ dưỡng." },
] as const;

/** ------------------------------------------------------------
 * LOCATION — nearby places & travel times
 * ------------------------------------------------------------ */
export const NEARBY_PLACES = [
  { name: "Hồ Hoàn Kiếm", time: "10 phút", category: "Trung tâm thành phố" },
  { name: "Đại học Bách Khoa Hà Nội", time: "5 phút", category: "Giáo dục" },
  { name: "Vincom Center Bà Triệu", time: "7 phút", category: "Mua sắm" },
  { name: "Bệnh viện Bạch Mai", time: "6 phút", category: "Y tế" },
  { name: "Ga Hà Nội", time: "8 phút", category: "Giao thông" },
  { name: "Sân bay Nội Bài", time: "35 phút", category: "Giao thông" },
] as const;

/** ------------------------------------------------------------
 * FLOOR PLANS
 * ------------------------------------------------------------ */
export const FLOOR_PLANS = [
  {
    id: "1br",
    type: "1 Phòng ngủ",
    area: "48 – 56 m²",
    price: "Từ 3.2 tỷ VNĐ",
    bedrooms: 1,
    bathrooms: 1,
    description: "Căn hộ tối ưu cho người độc thân hoặc cặp đôi trẻ, bố trí thông minh, tối đa hóa ánh sáng tự nhiên.",
  },
  {
    id: "2br",
    type: "2 Phòng ngủ",
    area: "68 – 82 m²",
    price: "Từ 4.6 tỷ VNĐ",
    bedrooms: 2,
    bathrooms: 2,
    description: "Không gian lý tưởng cho gia đình nhỏ, tách biệt khu sinh hoạt chung và phòng ngủ riêng tư.",
  },
  {
    id: "3br",
    type: "3 Phòng ngủ",
    area: "96 – 118 m²",
    price: "Từ 6.9 tỷ VNĐ",
    bedrooms: 3,
    bathrooms: 2,
    description: "Thiết kế rộng rãi cho gia đình nhiều thế hệ, phòng bếp mở liên thông phòng khách.",
  },
  {
    id: "penthouse",
    type: "Penthouse",
    area: "180 – 240 m²",
    price: "Liên hệ",
    bedrooms: 4,
    bathrooms: 4,
    description: "Không gian sống thượng lưu trên tầng cao nhất, sân vườn riêng và tầm nhìn toàn cảnh 360 độ.",
  },
] as const;

/** ------------------------------------------------------------
 * GALLERY
 * ------------------------------------------------------------ */
export const GALLERY_IMAGES = [
  { id: "g1", alt: "Mặt tiền dự án về đêm", category: "Kiến trúc" },
  { id: "g2", alt: "Sảnh đón tiếp chính", category: "Nội thất" },
  { id: "g3", alt: "Bể bơi vô cực tầng 18", category: "Tiện ích" },
  { id: "g4", alt: "Phòng khách căn hộ mẫu 2 phòng ngủ", category: "Nội thất" },
  { id: "g5", alt: "Vườn thiền trên cao", category: "Cảnh quan" },
  { id: "g6", alt: "Phòng gym trang bị chuẩn quốc tế", category: "Tiện ích" },
  { id: "g7", alt: "Toàn cảnh dự án nhìn từ trên cao", category: "Kiến trúc" },
  { id: "g8", alt: "Phòng ngủ chính căn Penthouse", category: "Nội thất" },
] as const;

/** ------------------------------------------------------------
 * TESTIMONIALS
 * ------------------------------------------------------------ */
export const TESTIMONIALS = [
  {
    name: "Nguyễn Minh Anh",
    role: "Cựu sinh viên Bách Khoa K58, cư dân căn 2PN",
    quote:
      "Điều khiến tôi chọn nơi đây không chỉ là vị trí, mà là cảm giác thuộc về một cộng đồng có cùng giá trị tri thức và cầu tiến.",
  },
  {
    name: "Trần Quốc Bảo",
    role: "Kỹ sư phần mềm, cư dân căn 3PN",
    quote:
      "Chất lượng bàn giao vượt kỳ vọng — từ vật liệu hoàn thiện đến tiến độ, mọi cam kết đều được thực hiện đúng như tư vấn ban đầu.",
  },
  {
    name: "Lê Thu Hà",
    role: "Nhà đầu tư, sở hữu 2 căn hộ cho thuê",
    quote:
      "Tỷ suất cho thuê thực tế vượt dự kiến nhờ vị trí gần các trường đại học lớn. Đây là một trong những khoản đầu tư hiệu quả nhất của tôi.",
  },
  {
    name: "Phạm Đức Long",
    role: "Cựu sinh viên Bách Khoa K52, cư dân Penthouse",
    quote:
      "Không gian sống giúp tôi vừa làm việc hiệu quả tại nhà, vừa tận hưởng những buổi tối yên tĩnh cùng gia đình trên sân vườn riêng.",
  },
] as const;

/** ------------------------------------------------------------
 * PRICING
 * ------------------------------------------------------------ */
export const PRICING_PLANS = [
  {
    id: "essential",
    name: "Essential",
    type: "1 – 2 Phòng ngủ",
    priceFrom: "3.2 tỷ VNĐ",
    highlight: false,
    features: [
      "Diện tích 48 – 82 m²",
      "Bàn giao hoàn thiện cơ bản cao cấp",
      "1 chỗ đỗ xe máy miễn phí năm đầu",
      "Ưu tiên đặt chỗ tiện ích chung",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    type: "2 – 3 Phòng ngủ",
    priceFrom: "4.6 tỷ VNĐ",
    highlight: true,
    features: [
      "Diện tích 68 – 118 m²",
      "Bàn giao hoàn thiện nội thất cao cấp",
      "1 chỗ đỗ ô tô ưu tiên",
      "Thẻ thành viên Câu lạc bộ cư dân",
      "Tư vấn thiết kế nội thất miễn phí",
    ],
  },
  {
    id: "penthouse",
    name: "Penthouse",
    type: "4 Phòng ngủ +",
    priceFrom: "Liên hệ",
    highlight: false,
    features: [
      "Diện tích 180 – 240 m²",
      "Sân vườn riêng & bể sục ngoài trời",
      "2 chỗ đỗ ô tô riêng biệt",
      "Dịch vụ quản gia riêng 24/7",
      "Bàn giao nội thất trọn gói cao cấp",
    ],
  },
] as const;

/** ------------------------------------------------------------
 * FAQ
 * ------------------------------------------------------------ */
export const FAQS = [
  {
    question: `${PROJECT_NAME} tọa lạc ở đâu?`,
    answer: `Dự án tọa lạc tại ${LOCATION}, kết nối thuận tiện tới trung tâm Hà Nội, các trường đại học lớn và hệ thống giao thông huyết mạch.`,
  },
  {
    question: "Tiến độ bàn giao dự kiến khi nào?",
    answer:
      "Dự án dự kiến bàn giao vào Quý IV năm 2027. Tiến độ xây dựng được cập nhật định kỳ hàng quý tới khách hàng đã đặt chỗ.",
  },
  {
    question: "Chính sách thanh toán như thế nào?",
    answer:
      "Khách hàng có thể lựa chọn thanh toán theo tiến độ (30% – 40% – 30%) hoặc thanh toán sớm để hưởng chiết khấu lên đến 5%. Ngân hàng liên kết hỗ trợ vay tới 70% giá trị căn hộ.",
  },
  {
    question: "Có hỗ trợ vay ngân hàng không?",
    answer:
      "Dự án có liên kết với các ngân hàng lớn hỗ trợ vay mua nhà với lãi suất ưu đãi trong 24 tháng đầu và thời gian vay lên đến 25 năm.",
  },
  {
    question: "Căn hộ có được bàn giao cùng nội thất không?",
    answer:
      "Các gói Essential và Signature bàn giao hoàn thiện cơ bản đến cao cấp; riêng Penthouse được bàn giao nội thất trọn gói theo phong cách được tư vấn riêng.",
  },
  {
    question: "Tôi có thể đặt lịch tham quan nhà mẫu không?",
    answer:
      "Có. Vui lòng để lại thông tin tại mục Liên hệ hoặc gọi hotline để được đội ngũ tư vấn sắp xếp lịch tham quan phù hợp.",
  },
] as const;

/** ------------------------------------------------------------
 * FOOTER
 * ------------------------------------------------------------ */
export const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://facebook.com", icon: "Facebook" },
  { label: "YouTube", href: "https://youtube.com", icon: "Youtube" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "Linkedin" },
  { label: "Zalo", href: "https://zalo.me", icon: "MessageCircle" },
] as const;
