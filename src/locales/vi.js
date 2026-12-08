
export default {
  nav: {
    home: "Trang chủ",
    about: "Giới thiệu",
    skills: "Kỹ năng",
    projects: "Dự án",
    experience: "Kinh nghiệm",
    contact: "Liên hệ"
  },

  hero: {
    availability: "Sẵn sàng cho cơ hội nghề nghiệp",
    greeting: "Xin chào, tôi là",
    name: "Nguyễn Phước Phát",
    role: "Tốt nghiệp ngành Khoa học Máy tính",
    description:
      "Quan tâm đến phát triển ứng dụng Web Full-stack và Computer Vision. Đam mê xây dựng các ứng dụng thực tiễn.",
    viewProjects: "Xem dự án",
    downloadCV: "Tải CV"
  },

  about: {
    label: "TÌM HIỂU THÊM VỀ TÔI",
    title: "Giới thiệu bản thân",
    description1:
      "Tôi tốt nghiệp ngành Khoa học Máy tính tại Đại học Cần Thơ, có kinh nghiệm thực hành trong phát triển ứng dụng Web Full-stack và Computer Vision.",
    description2:
      "Thông qua các dự án học tập và cá nhân, tôi đã làm việc với Python, C#, công nghệ Web, OCR và Machine Learning. Tôi quan tâm đến việc phát triển các giải pháp phần mềm thực tiễn và không ngừng nâng cao kỹ năng chuyên môn.",
    education: "Học vấn",
    university: "Đại học Cần Thơ",
    major: "Khoa học Máy tính",
    period: "2021 - 2025",
    gpa: "Điểm trung bình",
    degree: "Bằng Cử nhân"
  },
  skills: {
  label: "CÔNG NGHỆ TÔI SỬ DỤNG",
  title: "Kỹ năng chuyên môn",
  description:
    "Các công nghệ và công cụ tôi đã sử dụng thông qua những dự án học tập và cá nhân.",

  categories: {
    programming: "Ngôn ngữ lập trình",
    frontend: "Phát triển Frontend",
    backend: "Phát triển Backend",
    database: "Cơ sở dữ liệu",
    ai: "AI & Thị giác máy tính",
    tools: "Công cụ & Nền tảng"
  }
 },

projects: {
  label: "NHỮNG SẢN PHẨM TÔI ĐÃ XÂY DỰNG",
  title: "Dự án nổi bật",
  description:
    "Một số dự án học tập và cá nhân thể hiện kỹ năng kỹ thuật và khả năng giải quyết vấn đề của tôi.",

  viewCode: "Xem mã nguồn",
  liveDemo: "Xem Demo",
  featured: "Dự án nổi bật",

  items: {
    "floor-plan": {
      title: "Trích xuất thông tin từ bản vẽ thiết kế kiến trúc",
      category: "Computer Vision & Xử lý tài liệu",
      description:
        "Hệ thống phân tích bản vẽ kiến trúc PDF và trích xuất thông tin có cấu trúc về tường, cửa và các thành phần liên quan của công trình. Dữ liệu trích xuất được xuất dưới định dạng JSON."
    },

    "plastic-defect": {
      title: "Phát hiện khuyết tật bề mặt nhựa",
      category: "Computer Vision",
      description:
        "Dự án ứng dụng YOLO để phát hiện khuyết tật trên bề mặt nhựa. Dữ liệu huấn luyện nhân tạo được xây dựng từ dữ liệu thực tế nhằm giải quyết tình trạng thiếu dữ liệu mẫu."
    },

    "library": {
      title: "Website quản lý thư viện",
      category: "Phát triển Web Full-stack",
      description:
        "Ứng dụng web quản lý thư viện với các chức năng CRUD sách và quản lý hoạt động mượn sách."
    }
  }
 },
 experience: {
  label: "HÀNH TRÌNH NGHỀ NGHIỆP",
  title: "Kinh nghiệm làm việc",
  description:
    "Kinh nghiệm thực tế và những đóng góp của tôi trong các dự án phát triển phần mềm.",

  items: {
    cusc: {
      position: "Thực tập sinh",
      company: "Trung tâm Công nghệ Phần mềm Đại học Cần Thơ (CUSC)",
      project: "WikiCrop – Nền tảng tra cứu thông tin cây trồng",

      responsibilities: {
        wikicrop:
          "Phát triển và tích hợp các module cho WikiCrop, nền tảng tra cứu thông tin cây trồng được xây dựng trên MediaWiki.",

        keycloak:
          "Tích hợp Keycloak để quản lý tập trung danh tính và quyền truy cập vào hệ thống Wiki, nâng cao tính bảo mật và xác thực người dùng.",

        gitlab:
          "Tích hợp GitLab vào quy trình quản lý nội dung và dữ liệu của hệ thống, hỗ trợ đồng bộ hóa và quản lý phiên bản."
      }
    }
  }
},
contact: {
  label: "KẾT NỐI VỚI TÔI",
  title: "Liên hệ",
  description:
    "Tôi luôn sẵn sàng đón nhận những cơ hội công việc và hợp tác mới. Đừng ngần ngại liên hệ nếu bạn muốn trao đổi về một dự án hoặc cơ hội phù hợp.",

  infoTitle: "Thông tin liên hệ",
  email: "Địa chỉ Email",
  location: "Địa điểm",
  socialTitle: "Kết nối trực tuyến",

  form: {
    title: "Gửi tin nhắn cho tôi",
    name: "Họ và tên",
    namePlaceholder: "Nhập họ và tên",
    email: "Email của bạn",
    emailPlaceholder: "Nhập địa chỉ email",
    subject: "Tiêu đề",
    subjectPlaceholder: "Nội dung liên hệ",
    message: "Tin nhắn",
    messagePlaceholder: "Nhập nội dung tin nhắn...",
    submit: "Gửi tin nhắn",
    note: "Ứng dụng email của bạn sẽ được mở để gửi tin nhắn này."
  }
},

footer: {
  description: "Xây dựng các giải pháp phần mềm thực tiễn và không ngừng nâng cao kỹ năng chuyên môn.",

  navigation: "Liên kết nhanh",

  links: {
    home: "Trang chủ",
    about: "Giới thiệu",
    skills: "Kỹ năng",
    projects: "Dự án",
    experience: "Kinh nghiệm",
    contact: "Liên hệ"
  },

  copyright: "Đã đăng ký bản quyền.",
  backToTop: "Lên đầu trang"
}

};
