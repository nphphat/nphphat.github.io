
export const projects = [
  {
    id: "floor-plan-extraction",

    title: {
      EN: "Vietnamese Floor Plan Extraction",
      VI: "Trích xuất thông tin bản vẽ kiến trúc"
    },

    description: {
      EN: "A system for extracting structured information from Vietnamese residential architectural PDF drawings using computer vision and OCR techniques.",

      VI: "Hệ thống trích xuất thông tin có cấu trúc từ bản vẽ kiến trúc nhà ở Việt Nam dạng PDF bằng các kỹ thuật Computer Vision và OCR."
    },

    category: {
      EN: "Computer Vision",
      VI: "Thị giác máy tính"
    },

    image: "/images/projects/floor-plan.png",

    technologies: [
      "Python",
      "OpenCV",
      "PaddleOCR",
      "PyMuPDF",
      "Streamlit"
    ],

    github: "YOUR_GITHUB_REPOSITORY_URL",

    demo: "",

    featured: true
  },

  {
    id: "plastic-defect-detection",

    title: {
      EN: "Plastic Surface Defect Detection",
      VI: "Phát hiện lỗi bề mặt nhựa"
    },

    description: {
      EN: "An object detection project using YOLO to identify defects on plastic surfaces, with additional training data generated to address limited dataset availability.",

      VI: "Dự án sử dụng YOLO để phát hiện lỗi trên bề mặt nhựa, kết hợp tạo thêm dữ liệu huấn luyện nhằm giải quyết hạn chế về số lượng dữ liệu."
    },

    category: {
      EN: "Computer Vision",
      VI: "Thị giác máy tính"
    },

    image: "/images/projects/plastic-defect.png",

    technologies: [
      "Python",
      "YOLO",
      "OpenCV"
    ],

    github: "YOUR_GITHUB_REPOSITORY_URL",

    demo: "",

    featured: false
  },

  {
    id: "library-management",

    title: {
      EN: "Library Management Website",
      VI: "Website quản lý thư viện"
    },

    description: {
      EN: "A web application for managing books and library borrowing activities, including CRUD operations.",

      VI: "Ứng dụng web quản lý sách và hoạt động mượn trả, bao gồm các chức năng CRUD."
    },

    category: {
      EN: "Web Development",
      VI: "Phát triển Web"
    },

    image: "/images/projects/library.png",

    technologies: [
      "MongoDB",
      "Express.js",
      "Vue.js",
      "Node.js"
    ],

    github: "YOUR_GITHUB_REPOSITORY_URL",

    demo: "",

    featured: false
  }
];
