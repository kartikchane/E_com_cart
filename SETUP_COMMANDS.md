# Quick Setup Commands for Vibe Commerce

## Prerequisites Check
```powershell
# Check Node.js version
node --version

# Check npm version
npm --version

# Check if MongoDB service exists
Get-Service MongoDB -ErrorAction SilentlyContinue
```

## MongoDB Setup
```powershell
# Start MongoDB service
net start MongoDB

# Verify MongoDB is running
Get-Service MongoDB | Select-Object Status, Name

# Connect to MongoDB (optional verification)
mongosh
```

## Backend Setup
```powershell
# Navigate to backend directory
cd "d:\demo_project\Mock E-Com Cart\backend"

# Install dependencies
npm install

# Start the server (development mode with auto-reload)
npm run dev

# OR start without auto-reload
npm start
```

**Expected Output:**
```
🚀 Server running on port 5000
📍 API available at http://localhost:5000/api
MongoDB Connected: localhost
✅ Mock products seeded successfully
```

## Frontend Setup (New Terminal)
```powershell
# Navigate to frontend directory
cd "d:\demo_project\Mock E-Com Cart\frontend"

# Install dependencies
npm install

# Start React development server
npm start
```

**Expected Output:**
```
Compiled successfully!

You can now view vibe-commerce-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

## Testing Commands

### Test Backend API
```powershell
# Health check
Invoke-RestMethod -Uri "http://localhost:5000/api/health"

# Get all products
$products = Invoke-RestMethod -Uri "http://localhost:5000/api/products"
$products.Count  # Should return 10

# Get cart
$cart = Invoke-RestMethod -Uri "http://localhost:5000/api/cart"
Write-Output "Items: $($cart.items.Count), Total: $($cart.total)"

# Add to cart
$body = @{
    productId = "PRODUCT_ID_HERE"
    quantity = 2
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/cart" -Method Post -Body $body -ContentType "application/json"
```

### Alternative using cURL (if available)
```powershell
# Get products
curl http://localhost:5000/api/products

# Get cart
curl http://localhost:5000/api/cart
```

## Stopping Services

### Stop Backend
```powershell
# Press Ctrl+C in the backend terminal
```

### Stop Frontend
```powershell
# Press Ctrl+C in the frontend terminal
```

### Stop MongoDB (if needed)
```powershell
net stop MongoDB
```

## Troubleshooting Commands

### Check Port Usage
```powershell
# Check if port 5000 is in use
Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue

# Check if port 3000 is in use
Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
```

### Clear Node Modules and Reinstall
```powershell
# Backend
cd "d:\demo_project\Mock E-Com Cart\backend"
Remove-Item -Recurse -Force node_modules
npm install

# Frontend
cd "d:\demo_project\Mock E-Com Cart\frontend"
Remove-Item -Recurse -Force node_modules
npm install
```

### MongoDB Connection Issues
```powershell
# Check MongoDB service status
Get-Service MongoDB

# Restart MongoDB
net stop MongoDB
net start MongoDB

# Check MongoDB logs (typical location)
Get-Content "C:\Program Files\MongoDB\Server\*\log\mongod.log" -Tail 50
```

## Development Workflow

### Full Stack Development
```powershell
# Terminal 1: Backend
cd "d:\demo_project\Mock E-Com Cart\backend"
npm run dev

# Terminal 2: Frontend
cd "d:\demo_project\Mock E-Com Cart\frontend"
npm start
```

### Build for Production

#### Backend
```powershell
cd "d:\demo_project\Mock E-Com Cart\backend"
# No build step needed - Node.js runs directly
# Just ensure NODE_ENV is set to production
$env:NODE_ENV="production"
npm start
```

#### Frontend
```powershell
cd "d:\demo_project\Mock E-Com Cart\frontend"
npm run build
# Build output will be in the 'build' folder
```

## Environment Variables

### Backend (.env file location)
```
d:\demo_project\Mock E-Com Cart\backend\.env
```

**Contents:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vibe-commerce
NODE_ENV=development
```

### Frontend (optional .env file)
```
d:\demo_project\Mock E-Com Cart\frontend\.env
```

**Contents:**
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Git Commands

### Initialize Repository
```powershell
cd "d:\demo_project\Mock E-Com Cart"
git init
git add .
git commit -m "Initial commit: Vibe Commerce full-stack app"
```

### Add Remote and Push
```powershell
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

## Useful URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000/api
- **API Health:** http://localhost:5000/api/health
- **Products Endpoint:** http://localhost:5000/api/products
- **Cart Endpoint:** http://localhost:5000/api/cart

## Package Scripts Reference

### Backend (package.json)
- `npm start` - Start server with Node
- `npm run dev` - Start with nodemon (auto-reload)

### Frontend (package.json)
- `npm start` - Start development server
- `npm run build` - Create production build
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (irreversible)

---

**Ready to develop! 🚀**
