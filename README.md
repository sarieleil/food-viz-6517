# 🍎 Food Data Visualization

Interactive data visualization application using D3.js with three different chart types.

**Student:** [Your Name] - [Last 4 digits of ID]

## Features

### 10. Pie Chart
- Filter food by amount range
- Different color for each slice
- Percentage labels **inside** slices
- Food names **outside** slices  
- Chart occupies 80-90% of screen width

### 11. Vertical Bar Chart
- Filter food by amount range
- Green bars
- Sorted largest to smallest (top to bottom)
- Food names **inside** bars (right side)
- Amounts **outside** bars (left side)
- Chart occupies 70-90% of screen width

### 12. Scatter Plot
- Input up to 10 custom points (X, Y, Color)
- X and Y coordinates: 0-499
- Color codes: 1=Green, 2=Black, 3=Red
- Labeled axes with tick marks

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript, D3.js v7
- **Backend:** Node.js, Express
- **Data:** CSV file
- **Cloud:** Render (or Azure)

## Local Setup

### Prerequisites
- Node.js 18+
- Git

### Installation

```bash
# Navigate to project
cd food-viz

# Install dependencies
npm install

# Start server
npm start

# Visit: http://localhost:3000
```

## Cloud Deployment to Render

### Step 1: Push to GitHub

```bash
# Initialize git
git init

# Add files
git add .

# Commit
git commit -m "Initial commit - Food visualization"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/food-visualization.git

# Push
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Render

1. Go to https://render.com
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Connect your repository
5. Configure:
   - **Name:** `food-viz-[your-id]`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Add environment variable:
   - `NODE_ENV` = `production`
7. Click "Create Web Service"
8. Wait 3-5 minutes

### Your URL will be:
```
https://food-viz-[your-id].onrender.com
```

## Data File

CSV file located at: `/data/food-data.csv`

```csv
Amount,Food,Category
10,Apples,F
2,Bananas,F
40,Cherries,F
1,Daikon,V
10,Fig,F
50,Grapes,F
5,Peach,F
12,Celery,V
25,Watermelon,F
```

## Usage Instructions

### Pie Chart (Section 10)
1. Enter minimum amount (e.g., 5)
2. Enter maximum amount (e.g., 20)
3. Click "Generate Pie Chart"
4. View results with percentages inside slices and food names outside

### Bar Chart (Section 11)
1. Enter minimum amount (e.g., 5)
2. Enter maximum amount (e.g., 20)
3. Click "Generate Bar Chart"
4. View green bars sorted from largest (top) to smallest (bottom)

### Scatter Plot (Section 12)
1. Click "Add Point" to add more points (max 10)
2. Enter X coordinate (0-499)
3. Enter Y coordinate (0-499)
4. Enter Color: 1=Green, 2=Black, 3=Red
5. Click "Generate Scatter Plot"
6. View color-coded points on labeled axes

## File Structure

```
food-viz/
├── server.js              # Express server
├── package.json           # Dependencies
├── data/
│   └── food-data.csv     # Food dataset
└── public/
    ├── index.html        # Main page
    ├── css/
    │   └── styles.css    # Styling
    └── js/
        ├── app.js        # Application logic
        └── visualizations.js  # D3.js charts
```

## API Endpoints

- `GET /` - Main page
- `GET /api/food-data` - Get all food data
- `GET /api/food-data/filter?min=5&max=20` - Filter by amount range
- `GET /api/health` - Health check

## Requirements Met

- ✅ Cloud deployment (Render/Azure)
- ✅ CSV data uploaded to cloud
- ✅ Multiple text input boxes
- ✅ Pie chart with specific formatting
- ✅ Vertical bar chart with specific formatting
- ✅ Scatter plot with color-coded points
- ✅ No local software installation required

## Testing

1. Visit your deployed URL
2. Test Pie Chart with range 5-20
3. Test Bar Chart with range 5-20
4. Test Scatter Plot with sample points:
   - Point 1: X=100, Y=200, Color=1 (Green)
   - Point 2: X=300, Y=400, Color=2 (Black)
   - Point 3: X=250, Y=150, Color=3 (Red)

## Submission

**GitHub Repository:** https://github.com/[YOUR_USERNAME]/food-visualization

**Live Application:** https://food-viz-[your-id].onrender.com

**Name:** [Your Name] [Last 4 digits of ID]

---

## Support

For issues or questions, refer to:
- D3.js Documentation: https://d3js.org
- Render Documentation: https://render.com/docs
- Express.js: https://expressjs.com

---

**Assignment completed and deployed to cloud platform** ✅
