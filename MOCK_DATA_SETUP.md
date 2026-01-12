# Mock Data Setup for Frontend-Only Development

This project includes a mock data system that allows you to develop and test the frontend without needing a running backend server.

## How to Enable Mock Data

### Option 1: Using Environment Variable (Recommended)

Create a `.env.local` file in the root directory:

```bash
NEXT_PUBLIC_USE_MOCK_DATA=true
```

Then run:
```bash
npm run dev
```

### Option 2: Using npm Script

Run the development server with mock data enabled:

```bash
npm run dev:mock
```

## What's Included

The mock data system provides sample data for:

- **Products** - 8 sample products with images, prices, categories
- **Categories** - 6 product categories (chairs, sofas, tables, shelves, beds, lamps)
- **Users** - 2 sample users (admin and regular user)
- **Blogs** - 3 sample blog articles
- **Orders** - Sample order data
- **Feedback** - Sample feedback entries
- **Authentication** - Mock login/register functionality

## Mock API Endpoints

All API endpoints are mocked:

- `GET /api/products` - Returns list of products
- `GET /api/products/:id` - Returns single product
- `POST /api/products` - Creates new product
- `PUT /api/products/:id` - Updates product
- `DELETE /api/products/:id` - Deletes product

Similar endpoints exist for:
- `/api/categories`
- `/api/users`
- `/api/blogs`
- `/api/orders`
- `/api/feedback`
- `/api/auth/*`

## Mock Authentication

You can log in with these test accounts:

- **Admin**: `admin@example.com` (any password)
- **User**: `john@example.com` (any password)

The mock system accepts any password for these emails.

## Customizing Mock Data

Edit `utils/mockData.js` to customize the sample data:

```javascript
export const mockProducts = [
  {
    id: "your-id",
    title: "Your Product",
    price: 99.99,
    // ... other fields
  }
];
```

## Disabling Mock Data

To use the real backend API:

1. Remove or set `NEXT_PUBLIC_USE_MOCK_DATA=false` in `.env.local`
2. Or simply use `npm run dev` (without the `:mock` suffix)
3. Make sure your backend server is running on `http://localhost:8080`

## Notes

- Mock data is stored in-memory and resets on page refresh
- Changes to mock data (POST, PUT, DELETE) persist only during the current session
- The mock API simulates network delays (~300ms) for realistic behavior
- All mock endpoints return appropriate HTTP status codes

## Troubleshooting

If mock data isn't working:

1. Check that `NEXT_PUBLIC_USE_MOCK_DATA=true` is set
2. Restart the development server after changing environment variables
3. Check the browser console for the "✅ Mock API interceptor enabled" message
4. Verify that `utils/mockApi.js` and `utils/mockData.js` exist
