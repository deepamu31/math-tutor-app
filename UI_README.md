# LinkedIn Blog Generator - Web UI

## 🎨 User Interface

A modern, responsive web interface for the LinkedIn Blog Generator Agent.

## 🚀 Accessing the UI

Once the FastAPI server is running:

1. **Via Root URL**: http://localhost:8000/
   - The root URL automatically serves the UI

2. **Via Static Path**: http://localhost:8000/static/index.html
   - Direct access to the HTML file

## ✨ Features

### Input Form
- **Optional Topic Input**: Users can provide a specific topic or leave it empty
- **Auto-Discover Toggle**: Enable/disable automatic topic discovery
- **Clean, Modern Design**: Gradient background with card-based layout

### Generation Process
- **Animated Loading States**: Visual feedback during blog generation
- **Step-by-Step Progress**: Shows current agent step (discovery, research, writing, etc.)
- **Real-time Updates**: Progress indicators for each stage

### Results Display
- **Topic Card**: Highlights the selected topic with gradient styling
- **Blog Post**: Full blog content with word count
- **LinkedIn Summary**: Formatted summary with hashtags
- **Copy Buttons**: One-click copy for blog and summary
- **Download Option**: Download as text file

### User Experience
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Error Handling**: Clear error messages with retry option
- **Smooth Animations**: Fade-in effects and transitions
- **Accessibility**: Semantic HTML and keyboard navigation

## 🎯 Usage

1. **Start the Server**:
   ```bash
   python run.py
   # or
   docker-compose up
   ```

2. **Open Browser**: Navigate to http://localhost:8000

3. **Generate Blog**:
   - Option A: Leave topic empty and check "Auto-discover" → Click "Generate Blog"
   - Option B: Enter a specific topic → Click "Generate Blog"

4. **Review Results**:
   - Read the generated blog and summary
   - Copy content using the copy buttons
   - Download as text file if needed
   - Generate another blog with the "Generate Another Blog" button

## 📁 File Structure

```
static/
├── index.html    # Main UI HTML
├── style.css     # Styling and animations
└── script.js     # API integration and interactivity
```

## 🔧 Customization

### Colors
Edit `static/style.css` to customize the color scheme:
```css
:root {
    --primary-color: #0077b5;  /* LinkedIn blue */
    --secondary-color: #00a0dc;
    /* ... more colors ... */
}
```

### API Endpoint
The UI automatically detects the API base URL. If needed, modify `static/script.js`:
```javascript
const API_BASE_URL = window.location.origin;
```

## 🐛 Troubleshooting

**UI not loading?**
- Ensure the `static/` directory exists in the project root
- Check that FastAPI is running on the correct port
- Verify file paths in browser console

**API calls failing?**
- Check browser console for CORS errors
- Verify the API server is running
- Ensure `/health` endpoint responds

**Styling issues?**
- Clear browser cache
- Check that CSS file is loading (Network tab)
- Verify file paths are correct

## 📱 Mobile Support

The UI is fully responsive and works on:
- Desktop browsers (Chrome, Firefox, Safari, Edge)
- Tablets (iPad, Android tablets)
- Mobile phones (iOS, Android)

## 🎨 Design Principles

- **Modern**: Gradient backgrounds, smooth animations
- **Clean**: Card-based layout, ample whitespace
- **Intuitive**: Clear labels, obvious actions
- **Fast**: Optimized CSS, minimal JavaScript
- **Accessible**: Semantic HTML, keyboard navigation

---

**Enjoy generating LinkedIn blogs!** 🚀


