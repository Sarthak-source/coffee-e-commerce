// Mock API interceptor for frontend-only development
import axios from "axios";
import {
  mockProducts,
  mockCategories,
  mockUsers,
  mockBlogs,
  mockOrders,
  mockFeedback,
  findProductById,
  findCategoryById,
  findUserById,
  findBlogById
} from "./mockData";

// In-memory storage for mock data (simulates database)
let mockDataStore = {
  products: [...mockProducts],
  categories: [...mockCategories],
  users: [...mockUsers],
  blogs: [...mockBlogs],
  orders: [...mockOrders],
  feedback: [...mockFeedback],
  currentUser: null
};

// Generate unique ID
const generateId = () => {
  return Math.random().toString(36).substr(2, 9) + "-" + Date.now().toString(36);
};

// Simulate network delay
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms));

// Custom adapter for axios
const mockAdapter = async (config) => {
  await delay();
  
  const url = config.url;
  const method = config.method.toLowerCase();
  const baseURL = config.baseURL || "";
  
  // Remove baseURL from url for matching
  let path = url;
  if (baseURL && url.startsWith(baseURL)) {
    path = url.replace(baseURL, "");
  }
  
  // Handle different endpoints
  if (path.startsWith("/products")) {
    if (method === "get") {
      const idMatch = path.match(/\/products\/(.+)$/);
      if (idMatch) {
        // GET /products/:id
        const product = findProductById(idMatch[1]);
        return {
          data: product,
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      } else {
        // GET /products
        return {
          data: {
            rows: mockDataStore.products,
            count: mockDataStore.products.length
          },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    } else if (method === "post") {
      // POST /products
      const newProduct = {
        id: generateId(),
        ...config.data.data,
        createdAt: new Date().toISOString()
      };
      mockDataStore.products.push(newProduct);
      return {
        data: newProduct,
        status: 201,
        statusText: "Created",
        headers: {},
        config
      };
    } else if (method === "put") {
      // PUT /products/:id
      const idMatch = path.match(/\/products\/(.+)$/);
      if (idMatch) {
        const index = mockDataStore.products.findIndex(p => p.id === idMatch[1]);
        if (index !== -1) {
          mockDataStore.products[index] = { ...mockDataStore.products[index], ...config.data.data };
          return {
            data: mockDataStore.products[index],
            status: 200,
            statusText: "OK",
            headers: {},
            config
          };
        }
      }
      return {
        data: null,
        status: 404,
        statusText: "Not Found",
        headers: {},
        config
      };
    } else if (method === "delete") {
      // DELETE /products/:id
      const idMatch = path.match(/\/products\/(.+)$/);
      if (idMatch) {
        mockDataStore.products = mockDataStore.products.filter(p => p.id !== idMatch[1]);
        return {
          data: { success: true },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    }
  } else if (path.startsWith("/categories")) {
    if (method === "get") {
      const idMatch = path.match(/\/categories\/(.+)$/);
      if (idMatch) {
        const category = findCategoryById(idMatch[1]);
        return {
          data: category,
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      } else {
        return {
          data: {
            rows: mockDataStore.categories,
            count: mockDataStore.categories.length
          },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    } else if (method === "post") {
      const newCategory = {
        id: generateId(),
        ...config.data.data
      };
      mockDataStore.categories.push(newCategory);
      return {
        data: newCategory,
        status: 201,
        statusText: "Created",
        headers: {},
        config
      };
    } else if (method === "put") {
      const idMatch = path.match(/\/categories\/(.+)$/);
      if (idMatch) {
        const index = mockDataStore.categories.findIndex(c => c.id === idMatch[1]);
        if (index !== -1) {
          mockDataStore.categories[index] = { ...mockDataStore.categories[index], ...config.data.data };
          return {
            data: mockDataStore.categories[index],
            status: 200,
            statusText: "OK",
            headers: {},
            config
          };
        }
      }
    } else if (method === "delete") {
      const idMatch = path.match(/\/categories\/(.+)$/);
      if (idMatch) {
        mockDataStore.categories = mockDataStore.categories.filter(c => c.id !== idMatch[1]);
        return {
          data: { success: true },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    }
  } else if (path.startsWith("/users")) {
    if (method === "get") {
      const idMatch = path.match(/\/users\/(.+)$/);
      if (idMatch) {
        const user = findUserById(idMatch[1]);
        return {
          data: user,
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      } else {
        return {
          data: {
            rows: mockDataStore.users,
            count: mockDataStore.users.length
          },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    } else if (method === "post") {
      const newUser = {
        id: generateId(),
        ...config.data.data
      };
      mockDataStore.users.push(newUser);
      return {
        data: newUser,
        status: 201,
        statusText: "Created",
        headers: {},
        config
      };
    } else if (method === "put") {
      const idMatch = path.match(/\/users\/(.+)$/);
      if (idMatch) {
        const index = mockDataStore.users.findIndex(u => u.id === idMatch[1]);
        if (index !== -1) {
          mockDataStore.users[index] = { ...mockDataStore.users[index], ...config.data.data };
          return {
            data: mockDataStore.users[index],
            status: 200,
            statusText: "OK",
            headers: {},
            config
          };
        }
      }
    } else if (method === "delete") {
      const idMatch = path.match(/\/users\/(.+)$/);
      if (idMatch) {
        mockDataStore.users = mockDataStore.users.filter(u => u.id !== idMatch[1]);
        return {
          data: { success: true },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    }
  } else if (path.startsWith("/blogs")) {
    if (method === "get") {
      const idMatch = path.match(/\/blogs\/(.+)$/);
      if (idMatch) {
        const blog = findBlogById(idMatch[1]);
        return {
          data: blog,
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      } else {
        return {
          data: {
            rows: mockDataStore.blogs,
            count: mockDataStore.blogs.length
          },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    } else if (method === "post") {
      const newBlog = {
        id: generateId(),
        ...config.data.data,
        date: new Date().toISOString()
      };
      mockDataStore.blogs.push(newBlog);
      return {
        data: newBlog,
        status: 201,
        statusText: "Created",
        headers: {},
        config
      };
    } else if (method === "put") {
      const idMatch = path.match(/\/blogs\/(.+)$/);
      if (idMatch) {
        const index = mockDataStore.blogs.findIndex(b => b.id === idMatch[1]);
        if (index !== -1) {
          mockDataStore.blogs[index] = { ...mockDataStore.blogs[index], ...config.data.data };
          return {
            data: mockDataStore.blogs[index],
            status: 200,
            statusText: "OK",
            headers: {},
            config
          };
        }
      }
    } else if (method === "delete") {
      const idMatch = path.match(/\/blogs\/(.+)$/);
      if (idMatch) {
        mockDataStore.blogs = mockDataStore.blogs.filter(b => b.id !== idMatch[1]);
        return {
          data: { success: true },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    }
  } else if (path.startsWith("/orders")) {
    if (method === "get") {
      const idMatch = path.match(/\/orders\/(.+)$/);
      if (idMatch) {
        const order = mockDataStore.orders.find(o => o.id === idMatch[1]);
        return {
          data: order,
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      } else {
        return {
          data: {
            rows: mockDataStore.orders,
            count: mockDataStore.orders.length
          },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    } else if (method === "post") {
      const newOrder = {
        id: generateId(),
        ...config.data.data,
        order_date: new Date().toISOString()
      };
      mockDataStore.orders.push(newOrder);
      return {
        data: newOrder,
        status: 201,
        statusText: "Created",
        headers: {},
        config
      };
    } else if (method === "put") {
      const idMatch = path.match(/\/orders\/(.+)$/);
      if (idMatch) {
        const index = mockDataStore.orders.findIndex(o => o.id === idMatch[1]);
        if (index !== -1) {
          mockDataStore.orders[index] = { ...mockDataStore.orders[index], ...config.data.data };
          return {
            data: mockDataStore.orders[index],
            status: 200,
            statusText: "OK",
            headers: {},
            config
          };
        }
      }
    } else if (method === "delete") {
      const idMatch = path.match(/\/orders\/(.+)$/);
      if (idMatch) {
        mockDataStore.orders = mockDataStore.orders.filter(o => o.id !== idMatch[1]);
        return {
          data: { success: true },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    }
  } else if (path.startsWith("/feedback")) {
    if (method === "get") {
      const idMatch = path.match(/\/feedback\/(.+)$/);
      if (idMatch) {
        const feedback = mockDataStore.feedback.find(f => f.id === idMatch[1]);
        return {
          data: feedback,
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      } else {
        return {
          data: {
            rows: mockDataStore.feedback,
            count: mockDataStore.feedback.length
          },
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      }
    } else if (method === "post") {
      const newFeedback = {
        id: generateId(),
        ...config.data.data,
        date: new Date().toISOString()
      };
      mockDataStore.feedback.push(newFeedback);
      return {
        data: newFeedback,
        status: 201,
        statusText: "Created",
        headers: {},
        config
      };
    }
  } else if (path.startsWith("/auth")) {
    if (path === "/auth/me" && method === "get") {
      // GET /auth/me - return current user
      const token = config.headers?.Authorization?.replace("Bearer ", "");
      if (token && mockDataStore.currentUser) {
        return {
          data: mockDataStore.currentUser,
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      } else {
        throw {
          response: {
            status: 401,
            statusText: "Unauthorized",
            data: { message: "Not authenticated" }
          }
        };
      }
    } else if (path === "/auth/signin/local" && method === "post") {
      // POST /auth/signin/local - login
      const { email, password } = config.data;
      const user = mockDataStore.users.find(u => u.email === email);
      if (user && password) {
        // Mock token
        const token = `mock_token_${user.id}_${Date.now()}`;
        mockDataStore.currentUser = user;
        return {
          data: token,
          status: 200,
          statusText: "OK",
          headers: {},
          config
        };
      } else {
        throw {
          response: {
            status: 401,
            statusText: "Unauthorized",
            data: { message: "Invalid credentials" }
          }
        };
      }
    } else if (path === "/auth/signup" && method === "post") {
      // POST /auth/signup - register
      const { email, password, firstName, lastName } = config.data;
      const newUser = {
        id: generateId(),
        email,
        firstName: firstName || "User",
        lastName: lastName || "",
        role: "user",
        avatar: "/images/avatar.png",
        wishlist: []
      };
      mockDataStore.users.push(newUser);
      return {
        data: { success: true, message: "User registered successfully" },
        status: 201,
        statusText: "Created",
        headers: {},
        config
      };
    } else if (path === "/auth/verify-email" && method === "put") {
      return {
        data: { verified: true },
        status: 200,
        statusText: "OK",
        headers: {},
        config
      };
    } else if (path === "/auth/password-reset" && method === "put") {
      return {
        data: { success: true },
        status: 200,
        statusText: "OK",
        headers: {},
        config
      };
    } else if (path === "/auth/send-password-reset-email" && method === "post") {
      return {
        data: { success: true },
        status: 200,
        statusText: "OK",
        headers: {},
        config
      };
    }
  }
  
  // If no match, let the request proceed normally (will fail, but that's expected)
  throw {
    response: {
      status: 404,
      statusText: "Not Found",
      data: { message: "Mock endpoint not implemented" }
    }
  };
};

// Setup mock interceptor
export const setupMockApi = () => {
  // Request interceptor to set custom adapter
  axios.interceptors.request.use(
    async (config) => {
      // Only intercept if USE_MOCK_DATA is enabled
      if (process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true") {
        // Set custom adapter for this request
        config.adapter = mockAdapter;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  console.log("✅ Mock API interceptor enabled - Using mock data for development");
};
