// Mock data for frontend-only development

// Generate unique IDs
const generateId = () => Math.random().toString(36).substr(2, 9);

// Mock Products
export const mockProducts = [
  {
    id: "afaf98d5-4060-4408-967b-c4f4af3d1869",
    title: "Modern Wooden Chair",
    price: 299.99,
    description: "A beautifully crafted modern wooden chair that combines comfort and style. Perfect for any contemporary home.",
    image: [
      { publicUrl: "/images/e-commerce/home/product1.png" },
      { publicUrl: "/images/e-commerce/home/product2.png" },
      { publicUrl: "/images/e-commerce/home/product3.png" }
    ],
    categories: [{ id: "cat1", title: "chairs" }],
    stock: 15,
    rating: 4.5,
    reviews: 12
  },
  {
    id: "afaf98d5-4060-4408-967b-c4f4af3d1862",
    title: "Comfortable Sofa Set",
    price: 1299.99,
    description: "Luxurious three-seater sofa set with premium fabric. Perfect for your living room.",
    image: [
      { publicUrl: "/images/e-commerce/home/product2.png" },
      { publicUrl: "/images/e-commerce/home/product1.png" }
    ],
    categories: [{ id: "cat2", title: "sofas" }],
    stock: 8,
    rating: 4.8,
    reviews: 24
  },
  {
    id: "afaf98d5-4060-4408-967b-c4f4af3d1863",
    title: "Elegant Coffee Table",
    price: 449.99,
    description: "Stylish coffee table with glass top and wooden legs. A perfect centerpiece for your living room.",
    image: [
      { publicUrl: "/images/e-commerce/home/product3.png" },
      { publicUrl: "/images/e-commerce/home/product4.png" }
    ],
    categories: [{ id: "cat3", title: "tables" }],
    stock: 12,
    rating: 4.3,
    reviews: 18
  },
  {
    id: "afaf98d5-4060-4408-967b-c4f4af3d1864",
    title: "Minimalist Bookshelf",
    price: 599.99,
    description: "Modern bookshelf with multiple shelves. Perfect for organizing your books and decor items.",
    image: [
      { publicUrl: "/images/e-commerce/home/product4.png" },
      { publicUrl: "/images/e-commerce/home/product1.png" }
    ],
    categories: [{ id: "cat4", title: "shelves" }],
    stock: 6,
    rating: 4.6,
    reviews: 15
  },
  {
    id: "afaf98d5-4060-4408-967b-c4f4af3d1865",
    title: "Designer Dining Table",
    price: 899.99,
    description: "Large dining table that seats 6 people. Made from premium oak wood with a beautiful finish.",
    image: [
      { publicUrl: "/images/e-commerce/home/product5.png" },
      { publicUrl: "/images/e-commerce/home/product2.png" }
    ],
    categories: [{ id: "cat3", title: "tables" }],
    stock: 4,
    rating: 4.7,
    reviews: 20
  },
  {
    id: "prod-6",
    title: "Luxury Bed Frame",
    price: 1499.99,
    description: "King-size bed frame with elegant design. Includes headboard and footboard.",
    image: [
      { publicUrl: "/images/e-commerce/home/product1.png" }
    ],
    categories: [{ id: "cat5", title: "beds" }],
    stock: 3,
    rating: 4.9,
    reviews: 28
  },
  {
    id: "prod-7",
    title: "Modern Desk Chair",
    price: 349.99,
    description: "Ergonomic office chair with adjustable height and lumbar support. Perfect for home office.",
    image: [
      { publicUrl: "/images/e-commerce/home/product2.png" }
    ],
    categories: [{ id: "cat1", title: "chairs" }],
    stock: 10,
    rating: 4.4,
    reviews: 16
  },
  {
    id: "prod-8",
    title: "Vintage Side Table",
    price: 199.99,
    description: "Charming vintage-style side table with drawer. Adds character to any room.",
    image: [
      { publicUrl: "/images/e-commerce/home/product3.png" }
    ],
    categories: [{ id: "cat3", title: "tables" }],
    stock: 7,
    rating: 4.2,
    reviews: 11
  }
];

// Mock Categories
export const mockCategories = [
  { id: "cat1", title: "chairs", description: "Comfortable seating solutions" },
  { id: "cat2", title: "sofas", description: "Living room furniture" },
  { id: "cat3", title: "tables", description: "Dining and coffee tables" },
  { id: "cat4", title: "shelves", description: "Storage and organization" },
  { id: "cat5", title: "beds", description: "Bedroom furniture" },
  { id: "cat6", title: "lamps", description: "Lighting solutions" }
];

// Mock Users
export const mockUsers = [
  {
    id: "user1",
    email: "admin@example.com",
    firstName: "Admin",
    lastName: "User",
    role: "admin",
    avatar: "/images/avatar.png",
    wishlist: []
  },
  {
    id: "user2",
    email: "john@example.com",
    firstName: "John",
    lastName: "Doe",
    role: "user",
    avatar: "/images/avatar.png",
    wishlist: ["afaf98d5-4060-4408-967b-c4f4af3d1869"]
  }
];

// Mock Blogs
export const mockBlogs = [
  {
    id: "07aeff53-31e5-4276-8307-f855b22b6436",
    title: "What is Shabby Chic?",
    content: "Shabby chic is a design style that embraces a worn, aged appearance with distressed finishes and vintage elements...",
    image: [{ publicUrl: "/images/e-commerce/home/article1.jpg" }],
    date: "2020-03-12",
    author: "Design Team"
  },
  {
    id: "c4245ff9-6a53-4b13-8539-0b69b442cfd1",
    title: "Best Examples of Maximalism",
    content: "Maximalism is all about more is more. Learn how to embrace bold patterns, vibrant colors, and eclectic decor...",
    image: [{ publicUrl: "/images/e-commerce/home/article2.jpg" }],
    date: "2020-03-12",
    author: "Design Team"
  },
  {
    id: "57fbad3f-528a-43b2-83e8-32ba30708194",
    title: "What is Lorem Ipsum?",
    content: "Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries...",
    image: [{ publicUrl: "/images/e-commerce/home/article3.jpg" }],
    date: "2020-03-12",
    author: "Design Team"
  }
];

// Mock Orders
export const mockOrders = [
  {
    id: "order1",
    user: "user2",
    product: "afaf98d5-4060-4408-967b-c4f4af3d1869",
    amount: 1,
    order_date: new Date().toISOString(),
    status: "pending"
  }
];

// Mock Feedback
export const mockFeedback = [
  {
    id: "feedback1",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    message: "Great products and excellent customer service!",
    date: new Date().toISOString()
  }
];

// Helper function to find product by ID
export const findProductById = (id) => {
  return mockProducts.find(p => p.id === id) || mockProducts[0];
};

// Helper function to find category by ID
export const findCategoryById = (id) => {
  return mockCategories.find(c => c.id === id) || mockCategories[0];
};

// Helper function to find user by ID
export const findUserById = (id) => {
  return mockUsers.find(u => u.id === id) || mockUsers[0];
};

// Helper function to find blog by ID
export const findBlogById = (id) => {
  return mockBlogs.find(b => b.id === id) || mockBlogs[0];
};
