# 🚀 Running the African Village Foundation App

This guide explains how to start and run the project using the provided scripts.

---

## 📋 Quick Start (Easiest Method)

### Option 1: Double-Click (Recommended for Windows Users)

Simply double-click the **`RUN.bat`** file to start the development server!

The batch file will:
1. ✅ Navigate to the project directory
2. ✅ Install dependencies (if needed)
3. ✅ Kill any existing processes on port 3000
4. ✅ Start the development server
5. ✅ Display the access URLs

---

## 🔧 Available Scripts

### 1. **RUN.bat** - Start Development Server (Recommended)
**What it does:**
- Starts the development server
- Auto-installs dependencies if missing
- Clears port 3000 from previous runs

**How to use:**
```
Double-click RUN.bat
or
cmd /c RUN.bat
```

**Access URLs:**
- Local: http://localhost:3000
- Network: http://192.168.56.1:3000

---

### 2. **RUN.ps1** - PowerShell Version
**What it does:**
- Same as RUN.bat but with enhanced output
- Better error handling
- Colored terminal messages

**How to use:**
```powershell
# In PowerShell, navigate to project folder and run:
./RUN.ps1

# If you get permission error, first run:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

### 3. **BUILD_AND_RUN.bat** - Production Build
**What it does:**
- Builds the project for production
- Starts the production server

**How to use:**
```
Double-click BUILD_AND_RUN.bat
```

**Use this when:**
- You want to test production build locally
- Before deploying to production server
- To check for build errors

---

## 💻 Manual Commands

If you prefer to run commands manually:

### Development Server
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Production Server
```bash
npm run start
```

### Install Dependencies
```bash
npm install
```

---

## 🌐 Access the App

Once the server is running:

### From Your Computer
```
http://localhost:3000
```

### From Mobile/Another Device on Network
```
http://192.168.56.1:3000
```

---

## ⚙️ Troubleshooting

### Problem: "Port 3000 already in use"
**Solution:** The script automatically clears port 3000. If it still fails:
```powershell
taskkill /F /IM node.exe
```

### Problem: "npm not found"
**Solution:** Install Node.js from https://nodejs.org/

### Problem: "Permission denied on RUN.ps1"
**Solution:** Run this once in PowerShell:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Problem: Dependencies not installing
**Solution:** Clear npm cache and reinstall:
```bash
npm cache clean --force
npm install
```

---

## 📱 Testing on Mobile

1. Open the terminal/script output and note the Network IP URL
2. On your mobile device, open browser
3. Go to: `http://192.168.56.1:3000`
4. Test the donation and apply flows

---

## 🛑 Stopping the Server

Press **`Ctrl+C`** in the terminal window to stop the server.

---

## 📊 Server Logs

The development server displays:
- Request URLs and response codes
- Payment transaction logs
- PayHero API calls
- Error messages

Watch these logs to debug issues:
```
[Payment] Created: MSF-xxx { phone: '254...', amount: 100 }
[PayHero STK] Response Status: 201
POST /api/payhero/stk 200
```

---

## 🔗 Project Structure

```
sonko-foundation-clone/
├── RUN.bat ..................... Start dev server (Windows)
├── RUN.ps1 ..................... Start dev server (PowerShell)
├── BUILD_AND_RUN.bat ........... Build & run production
├── app/
│   ├── page.tsx ............... Homepage
│   ├── layout.tsx ............. Root layout
│   └── api/payhero/ ........... Payment API endpoints
├── components/ ................. UI components
├── lib/ ........................ Utilities & API functions
├── .env.local .................. Environment variables
└── next.config.mjs ............ Next.js config
```

---

## 📚 Documentation

- **QUICK_START.md** - Quick reference guide
- **DEPLOYMENT_GUIDE.md** - Full deployment guide
- **API_REFERENCE.md** - API endpoint documentation

---

## ✅ Checklist Before Running

- [ ] Node.js installed (check with `node -v`)
- [ ] npm installed (check with `npm -v`)
- [ ] Project folder downloaded/cloned
- [ ] `.env.local` file has valid PayHero credentials
- [ ] Port 3000 is not used by another application

---

## 🎯 Common Tasks

### Add a new dependency
```bash
npm install package-name
```

### Update all dependencies
```bash
npm update
```

### Check for unused packages
```bash
npm audit
```

### Reinstall from scratch
```bash
rm -r node_modules package-lock.json
npm install
```

---

## 🚀 Ready to Start?

**Easiest way:**
1. Double-click `RUN.bat`
2. Wait for "Ready in X.Xs"
3. Open http://localhost:3000
4. Start testing!

**Or use PowerShell:**
```powershell
./RUN.ps1
```

---

**Happy coding! 🎉**
