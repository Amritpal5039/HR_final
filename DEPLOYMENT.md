# The Placement Hub - VPS Deployment Guide

This guide provides step-by-step instructions to deploy **The Placement Hub** Next.js application from scratch on a Linux VPS (Ubuntu 22.04 LTS recommended). 

We will cover setting up Node.js, a local MongoDB instance, PM2 for process management, Nginx as a reverse proxy, and SSL certificates for HTTPS.

---

## Step 1: Initial Server Setup

First, connect to your VPS via SSH:
```bash
ssh root@your_server_ip
```

Update your system packages to ensure everything is up to date:
```bash
sudo apt update && sudo apt upgrade -y
```

Install essential packages:
```bash
sudo apt install curl git ufw nano -y
```

---

## Step 2: Install Node.js (v20 LTS recommended)

Next.js requires Node.js. Install it via the NodeSource repository:

```bash
# Download and import the Nodesource GPG key
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | sudo gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg

# Create deb repository
NODE_MAJOR=20
echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_$NODE_MAJOR.x nodistro main" | sudo tee /etc/apt/sources.list.d/nodesource.list

# Install Node and npm
sudo apt-get update
sudo apt-get install nodejs -y
```

Verify the installation:
```bash
node -v
npm -v
```

---

## Step 3: Install & Configure MongoDB

Install the MongoDB Community Edition locally on your server:

```bash
# Import the public key
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | \
   sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg \
   --dearmor

# Create the list file
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Reload local package database and install
sudo apt-get update
sudo apt-get install -y mongodb-org
```

Start MongoDB and ensure it runs automatically on server boot:
```bash
sudo systemctl start mongod
sudo systemctl enable mongod
```

Check its status:
```bash
sudo systemctl status mongod
```

*(By default, MongoDB runs on `mongodb://localhost:27017` with no authentication required for local connections, which is fine as long as your VPS firewall blocks public access to port 27017).*

---

## Step 4: Get Your Application Code

You can either clone your project using Git, or upload it via FTP/SCP.

**Option A: Clone via Git (Recommended)**
```bash
cd /var/www
sudo git clone https://github.com/your-username/placement-hub.git
cd placement-hub
```

**Option B: Upload Files (if not using Git)**
Use FileZilla (SFTP) or `scp` to copy your local project folder to `/var/www/placement-hub` on the server.

---

## Step 5: Environment Variables

Navigate into your project directory and create the `.env` file:

```bash
cd /var/www/placement-hub
nano .env
```

Paste your environment variables. Make sure your MongoDB URI points to your newly installed local database:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/placement_hub

# Next.js Secrets
NEXTAUTH_URL=https://yourdomain.com
JWT_SECRET=your_super_secret_jwt_key
JWT_REFRESH_SECRET=your_super_secret_refresh_key

# Node Environment
NODE_ENV=production

# Admin details for seed script (optional if seeding)
ADMIN_EMAIL=admin@theplacementhub.pk
ADMIN_PASSWORD=Admin@123456
```
*(Press `Ctrl+O`, `Enter` to save, then `Ctrl+X` to exit).*

---

## Step 6: Install Dependencies and Build

Install the node modules and build the Next.js production app:

```bash
npm install
npm run build
```

*(Optional)* Run your seed script to set up the default admin and roles on your new database:
```bash
npm run seed
```

---

## Step 7: Process Management with PM2

We use PM2 to keep the Node.js application running in the background forever and restart it if it crashes.

Install PM2 globally:
```bash
sudo npm install -g pm2
```

Start the application:
```bash
pm2 start npm --name "placement-hub" -- start
```

Save the PM2 process list so the app starts automatically when the VPS reboots:
```bash
pm2 startup
# Run the command PM2 tells you to run in the terminal output
pm2 save
```

---

## Step 8: Set Up Nginx Reverse Proxy

Nginx will catch incoming web traffic on port 80 (HTTP) and 443 (HTTPS) and forward it to your PM2 app running on port 3000.

Install Nginx:
```bash
sudo apt install nginx -y
```

Create a new Nginx configuration file for your app:
```bash
sudo nano /etc/nginx/sites-available/placement-hub
```

Paste the following configuration (replace `yourdomain.com` with your actual domain name):

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        
        # IP Tracking (important for audit logs if needed)
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_addrs;
    }
}
```

Enable the site and remove the default Nginx page:
```bash
sudo ln -s /etc/nginx/sites-available/placement-hub /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
```

Test the configuration and reload Nginx:
```bash
sudo nginx -t
sudo systemctl reload nginx
```

---

## Step 9: Configure Firewall (UFW)

Secure your server by ensuring only specific ports are open.

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
# Do NOT allow port 27017 so MongoDB remains secure from the outside world!
sudo ufw enable
```

---

## Step 10: Enable SSL with Let's Encrypt (HTTPS)

First, **make sure your domain name's DNS strictly points to the VPS's IP address.**

Install Certbot to get an automatic free SSL certificate:

```bash
sudo apt install certbot python3-certbot-nginx -y
```

Obtain the certificate:
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Certbot will automatically edit your Nginx configuration to add the SSL certificates and redirect all HTTP traffic to HTTPS.

---

### 🎉 Deployment Complete!
You should now be able to visit `https://yourdomain.com` and see your lightning-fast production build of The Placement Hub!

**Useful Commands for Maintenance:**
- See live server logs: `pm2 logs placement-hub`
- Restart app after pulling new updates: `pm2 restart placement-hub`
- Check database status: `sudo systemctl status mongod`
