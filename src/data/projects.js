
export const projects = [
  {
    id: "floor-plan-extraction",

    title: {
      EN: "Vietnamese Architectural Drawing Information Extraction",
      VI: "Trích xuất thông tin từ bản vẽ kiến trúc ở Việt Nam"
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

    github: "https://github.com/nphphat/Vietnamese-Architectural-Drawing-Information-Extraction",

    demo: "",

    featured: true
  },

  {
    id: "printing-error-defect-detection",

    title: {
      EN: "Printing Error Defect Detection",
      VI: "Phát hiện lỗi in ấn bề mặt nhựa"
    },

    description: {
      EN: "An object detection project using YOLO to printing error defects on plastic surfaces, with additional training data generated to address limited dataset availability.",

      VI: "Dự án sử dụng YOLO để phát hiện lỗi in ấn trên bề mặt nhựa, kết hợp tạo thêm dữ liệu huấn luyện nhằm giải quyết hạn chế về số lượng dữ liệu."
    },

    category: {
      EN: "Computer Vision",
      VI: "Thị giác máy tính"
    },

    image: "/images/projects/printing-error-defect.png",

    technologies: [
      "Python",
      "YOLO",
      "OpenCV"
    ],

    github: "https://github.com/nphphat/Printing-Error-Detection",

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

    github: "https://github.com/nphphat/Library-Management",

    demo: "",

    featured: false
  }
];
