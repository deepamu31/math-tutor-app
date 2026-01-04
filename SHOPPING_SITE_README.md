# ShopSmart - Online Shopping Site with AI Customer Service

A complete online shopping website integrated with an AI-powered customer service agent built on the Agentforce platform.

## Features

### 🛍️ Shopping Features
- **Product Catalog**: Browse products by category or search
- **Shopping Cart**: Add, remove, and manage items
- **Checkout**: Complete order placement with shipping information
- **Order Tracking**: View order status and tracking information

### 🤖 AI Customer Service Agent
- **Intelligent Chat**: AI-powered customer service chat widget
- **Product Search**: Help customers find products
- **Order Status**: Check order status and tracking
- **Shipping Info**: Answer shipping and delivery questions
- **Returns & Refunds**: Process return requests
- **Store Policies**: Answer questions about store policies

## Getting Started

### Prerequisites
- Python 3.11+
- OpenAI API key (for AI agent)
- FastAPI server running

### Installation

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Set up environment variables**:
   Create a `.env` file with:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Start the server**:
   ```bash
   uvicorn src.api.main:app --host 0.0.0.0 --port 8000 --reload
   ```

### Accessing the Shopping Site

Once the server is running:

1. **Shopping Site**: http://localhost:8000/shop
2. **API Documentation**: http://localhost:8000/docs
3. **Health Check**: http://localhost:8000/health

## Using the Shopping Site

### Browsing Products
- Use the search bar to find products by name or description
- Filter by category using the category buttons
- Click "Add to Cart" to add products to your cart

### Shopping Cart
- Click the cart icon in the header to view your cart
- Adjust quantities using the +/- buttons
- Remove items using the trash icon
- Click "Checkout" when ready to place an order

### Checkout Process
1. Fill in shipping information
2. Enter your email address
3. Review order summary
4. Click "Place Order"
5. Receive order confirmation with order ID and tracking number

### AI Customer Service
- Click the chat icon in the bottom-right corner
- Ask questions about:
  - Products: "Show me wireless headphones"
  - Order status: "What's the status of order ORD-12345678?"
  - Shipping: "When will my order arrive?"
  - Returns: "I want to return my order"
  - Policies: "What's your return policy?"

## API Endpoints

### Shopping API (`/api/shopping`)

- `GET /api/shopping/products` - Get all products
- `GET /api/shopping/products?category=Electronics` - Filter by category
- `GET /api/shopping/products?search=headphones` - Search products
- `GET /api/shopping/products/{product_id}` - Get product details
- `GET /api/shopping/cart/{cart_id}` - Get cart contents
- `POST /api/shopping/cart/{cart_id}/add` - Add item to cart
- `DELETE /api/shopping/cart/{cart_id}/item/{product_id}` - Remove item
- `POST /api/shopping/orders` - Create new order
- `GET /api/shopping/orders/{order_id}` - Get order details
- `POST /api/shopping/customer-service/chat` - Chat with AI agent

## Architecture

### Frontend
- **HTML/CSS/JavaScript**: Modern, responsive design
- **Product Catalog**: Dynamic product grid with filtering
- **Shopping Cart**: Sidebar cart with real-time updates
- **Checkout**: Modal checkout form
- **AI Chat Widget**: Floating chat widget with conversation history

### Backend
- **FastAPI**: RESTful API server
- **LangGraph**: AI agent orchestration
- **OpenAI GPT-4**: AI customer service agent
- **In-Memory Storage**: Product and order databases (can be replaced with real DB)

### AI Agent (Agentforce Platform)
- **Intent Classification**: Understands customer queries
- **Tool Usage**: Uses tools to search products, check orders, etc.
- **Response Generation**: Generates natural, helpful responses
- **Session Management**: Maintains conversation context

## Product Database

The site comes with a sample product database including:
- Electronics (Headphones, Smart Watch, Wireless Mouse)
- Fitness (Yoga Mat, Running Shoes)
- Office (Laptop Stand)
- Food & Beverage (Coffee Beans)
- Accessories (Backpack)

You can extend the product database in `src/agent/customer_service_tools.py`.

## Customization

### Adding Products
Edit `PRODUCTS_DATABASE` in `src/agent/customer_service_tools.py`:

```python
PRODUCTS_DATABASE = [
    {
        "id": "9",
        "name": "Your Product Name",
        "price": 99.99,
        "description": "Product description",
        "category": "Category",
        "stock": 50,
        "rating": 4.5
    },
    # ... more products
]
```

### Styling
Customize colors and styles in `static/shop.css` using CSS variables:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    /* ... more variables */
}
```

### AI Agent Behavior
Modify the customer service agent in:
- `src/agent/customer_service_nodes.py` - Agent logic
- `src/agent/customer_service_tools.py` - Available tools
- `src/agent/customer_service_graph.py` - Agent workflow

## Troubleshooting

### AI Chat Not Working
- Ensure `OPENAI_API_KEY` is set in `.env`
- Check server logs for API errors
- Verify OpenAI API key is valid and has credits

### Products Not Loading
- Check browser console for errors
- Verify API endpoint is accessible: http://localhost:8000/api/shopping/products
- Check server logs for errors

### Cart Not Persisting
- Cart is stored in browser localStorage
- Clear browser data will reset cart
- In production, implement server-side cart storage

## Production Deployment

For production deployment:

1. **Database**: Replace in-memory storage with PostgreSQL/MongoDB
2. **Authentication**: Add user authentication and authorization
3. **Payment**: Integrate payment gateway (Stripe, PayPal, etc.)
4. **Email**: Add email notifications for orders
5. **Analytics**: Add analytics tracking
6. **Security**: Implement rate limiting, input validation
7. **Caching**: Add Redis for session and product caching
8. **CDN**: Serve static files via CDN

## License

MIT License

## Support

For issues or questions, please check:
- API Documentation: http://localhost:8000/docs
- Server logs for error messages
- OpenAI API status

---

**Powered by Agentforce Platform** - Building intelligent AI agents for customer service.

