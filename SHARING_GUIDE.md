# How to Share Your Fuji36 Website Temporarily

## Option 1: Using ngrok (Recommended - Easiest)

### Steps:

1. **Install ngrok:**
   - Go to https://ngrok.com/download
   - Download and extract ngrok
   - Or install via package manager:
     ```powershell
     # Using Chocolatey (if installed)
     choco install ngrok
     
     # Or download from website and add to PATH
     ```

2. **Sign up for free ngrok account:**
   - Go to https://dashboard.ngrok.com/signup
   - Get your authtoken from the dashboard

3. **Configure ngrok:**
   ```powershell
   ngrok config add-authtoken YOUR_AUTH_TOKEN
   ```

4. **Start your Vite dev server:**
   ```powershell
   npm run dev
   ```
   Note the port (usually 5173)

5. **In a new terminal, start ngrok:**
   ```powershell
   ngrok http 5173
   ```

6. **Share the URL:**
   - ngrok will give you a URL like: `https://abc123.ngrok-free.app`
   - Share this URL with your 3 people
   - The URL works as long as your computer is running and ngrok is active

### Notes:
- Free ngrok URLs change each time you restart (unless you have a paid plan)
- The tunnel is active only while your dev server and ngrok are running
- Anyone with the URL can access your site

---

## Option 2: Local Network Sharing (If on Same Network)

### Steps:

1. **Find your local IP address:**
   ```powershell
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)

2. **Start Vite dev server with host option:**
   ```powershell
   npm run dev -- --host
   ```
   Or modify `package.json` to add:
   ```json
   "dev": "vite --host"
   ```

3. **Share the URL:**
   - Share: `http://YOUR_IP_ADDRESS:5173`
   - Example: `http://192.168.1.100:5173`

### Notes:
- Only works if all 3 people are on the same network (WiFi/LAN)
- Your firewall might block the connection (you may need to allow it)

---

## Option 3: Using LocalTunnel (Free Alternative)

### Steps:

1. **Install LocalTunnel:**
   ```powershell
   npm install -g localtunnel
   ```

2. **Start your dev server:**
   ```powershell
   npm run dev
   ```

3. **In a new terminal, create tunnel:**
   ```powershell
   lt --port 5173
   ```

4. **Share the URL provided** (e.g., `https://random-name.loca.lt`)

---

## Option 4: Build and Use Vite Preview (Local Network)

### Steps:

1. **Build the production version:**
   ```powershell
   npm run build
   ```

2. **Start preview server:**
   ```powershell
   npm run preview -- --host
   ```

3. **Share your IP address** (same as Option 2)

---

## Quick Start Script (ngrok)

I can create a simple script to automate this. Would you like me to create it?

---

## Security Note

These are temporary solutions for sharing with trusted people. For production, use proper cloud hosting with authentication.
