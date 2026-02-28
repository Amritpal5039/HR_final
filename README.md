# The Placement Hub — Production Deployment Guide

## Tech Stack
- **Frontend/Backend**: Next.js 14 (App Router, TypeScript)
- **Database**: MongoDB (local)
- **Authentication**: JWT (Access + Refresh tokens, HttpOnly cookies)
- **HTTP Client**: Axios
- **Styling**: Tailwind CSS
- **File Uploads**: Multer (local storage)
- **Email**: Nodemailer
- **Validation**: Zod + React Hook Form

---

## Prerequisites (VPS Setup)

### 1. Server Requirements
- Ubuntu 20.04+ / Debian 11+
- 1GB RAM minimum (2GB recommended)
- Node.js 20+ 
- MongoDB 7+
- Nginx (reverse proxy)
- PM2 (process manager)

### 2. Install Node.js 20
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
node --version  # should be v20+
```

### 3. Install MongoDB
```bash
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | sudo gpg -o /usr/share/keyrings/mongodb-server-7.0.gpg --dearmor
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-7.0.gpg ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
sudo apt-get update && sudo apt-get install -y mongodb-org
sudo systemctl start mongod && sudo systemctl enable mongod
```

### 4. Install PM2 and Nginx
```bash
sudo npm install -g pm2
sudo apt-get install -y nginx
```

---

## Installation Steps

### Step 1: Upload Project
```bash
# Upload your project zip to the server, then:
cd /var/www
sudo unzip placement-hub.zip -d placement-hub
sudo chown -R $USER:$USER /var/www/placement-hub
cd /var/www/placement-hub
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Environment
```bash
cp .env.example .env
nano .env
```

Fill in ALL values in `.env`:
```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/placement_hub

# JWT Secrets (generate strong random strings!)
JWT_SECRET=CHANGE_THIS_TO_A_LONG_RANDOM_STRING_AT_LEAST_64_CHARS
JWT_REFRESH_SECRET=ANOTHER_DIFFERENT_LONG_RANDOM_STRING_HERE
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# App URL (your actual domain)
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NODE_ENV=production

# Email (Gmail App Password recommended)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=youraddress@gmail.com
SMTP_PASS=your_gmail_app_password
SMTP_FROM="The Placement Hub <noreply@yourdomain.com>"

# File Upload
UPLOAD_DIR=./public/uploads
MAX_FILE_SIZE=5242880

# Admin Seed Credentials
ADMIN_EMAIL=admin@theplacementhub.pk
ADMIN_PASSWORD=YourSecureAdminPassword123!
ADMIN_FIRST_NAME=Super
ADMIN_LAST_NAME=Admin
```

> **Generate secure JWT secrets:**
> ```bash
> node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
> ```

### Step 4: Create Upload Directories
```bash
mkdir -p public/uploads/resumes public/uploads/photos
chmod 755 public/uploads
```

### Step 5: Seed Database
```bash
npm run seed
```
This creates:
- 4 roles (superadmin, hr_manager, recruiter, viewer)
- 1 superadmin account (from .env ADMIN_* values)
- 5 sample companies
- 6 sample job posts

### Step 6: Build for Production
```bash
npm run build
```

### Step 7: Start with PM2
```bash
pm2 start npm --name "placement-hub" -- start
pm2 startup
pm2 save
```

Check it's running:
```bash
pm2 status
pm2 logs placement-hub
```

---

## Nginx Configuration

```bash
sudo nano /etc/nginx/sites-available/placement-hub
```

Paste this config:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    ssl_certificate     /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header X-XSS-Protection "1; mode=block";

    # Upload size limit (for resume/photo uploads)
    client_max_body_size 10M;

    location / {
        proxy_pass         http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header   Upgrade $http_upgrade;
        proxy_set_header   Connection 'upgrade';
        proxy_set_header   Host $host;
        proxy_set_header   X-Real-IP $remote_addr;
        proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Serve static uploads directly (faster)
    location /uploads/ {
        alias /var/www/placement-hub/public/uploads/;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

Enable and test:
```bash
sudo ln -s /etc/nginx/sites-available/placement-hub /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

## SSL Certificate (Free via Let's Encrypt)

```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Auto-renewal is set up automatically.

---

## Pages & Routes

| URL | Description |
|-----|-------------|
| `/` | Landing page |
| `/jobs` | Job search & listings |
| `/jobs/[id]` | Single job detail & apply |
| `/auth/register` | Full-page 3-step registration (with photo upload) |
| `/auth/login` | Sign in |
| `/career-tips` | Career articles |
| `/resume-help` | Resume guide |
| `/dashboard` | Candidate — my applications |
| `/dashboard/profile` | Candidate — edit profile + photo + resume |
| `/dashboard/saved-jobs` | Candidate — bookmarked jobs |
| `/admin/login` | Admin sign in |
| `/admin` | Admin dashboard |
| `/admin/jobs` | Manage job posts |
| `/admin/jobs/new` | Post new job |
| `/admin/applicants` | View all applicants + update status |
| `/admin/companies` | Manage companies |

---

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new candidate |
| POST | `/api/auth/login` | Login (user or admin) |
| POST | `/api/auth/logout` | Logout + clear cookies |

### Jobs
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/jobs/search` | Search jobs with filters |
| GET | `/api/jobs/[id]` | Single job by ID or slug |
| POST | `/api/jobs` | Create job (admin) |
| PATCH | `/api/admin/jobs/[id]` | Update job (admin) |
| DELETE | `/api/admin/jobs/[id]` | Delete job (admin) |

### Applications
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/applications` | Submit application |
| GET | `/api/applications` | My applications (user) |
| GET | `/api/admin/applicants/list` | All applicants (admin) |
| PATCH | `/api/admin/applicants/[id]/status` | Update status (admin) |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users/me` | Get own profile |
| PUT | `/api/users/me` | Update profile |
| POST | `/api/users/profile-photo` | Upload profile photo |
| POST | `/api/upload/resume` | Upload resume |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard statistics |
| GET | `/api/admin/companies` | List companies |
| POST | `/api/admin/companies` | Add company |

---

## Admin Panel Usage

1. **First Login**: Go to `/admin/login`, use ADMIN_EMAIL and ADMIN_PASSWORD from `.env`
2. **Add Companies**: Go to `/admin/companies` → Add companies before posting jobs
3. **Post Jobs**: Go to `/admin/jobs/new` → Fill details → Publish
4. **Review Applicants**: Go to `/admin/applicants` → Click any applicant → View resume → Update status
5. **Create Staff**: (Extend via `/admin/staff` — implement as needed for your team)

---

## Customization

### Replace Placeholder Images
Put your actual photos in `/public/images/`:
- `office.jpg` — Office interior photo
- `owner.jpg` — Owner/director photo

Then update `OfficeSection.tsx`:
```tsx
// Uncomment and replace placeholders:
import Image from 'next/image';
<Image src="/images/office.jpg" fill className="object-cover" alt="Our Office" />
```

### Update Contact Details
Edit `components/home/index.tsx` — find the ContactSection and update:
- Office address
- Phone numbers
- WhatsApp number  
- Email address
- Google Maps embed URL

### Update Social Media Links
Same file — find the social media links array and replace `'#'` with actual URLs.

### Add Google Maps
In `ContactSection`, replace the map placeholder div with:
```tsx
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE_HERE"
  width="100%" height="320" style={{ border: 0 }}
  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
  className="rounded-2xl"
/>
```

---

## Monitoring & Maintenance

```bash
# View live logs
pm2 logs placement-hub

# Restart after changes
pm2 restart placement-hub

# Rebuild and restart
npm run build && pm2 restart placement-hub

# MongoDB backup
mongodump --db placement_hub --out /backups/$(date +%Y%m%d)

# Set up daily backups (add to crontab)
# crontab -e
# 0 2 * * * mongodump --db placement_hub --out /backups/$(date +%Y%m%d) --gzip
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| App won't start | Check `pm2 logs` for errors. Verify `.env` is complete. |
| MongoDB connection failed | `sudo systemctl status mongod`. Check MONGODB_URI. |
| Emails not sending | Verify SMTP credentials. For Gmail, use an App Password. |
| File uploads failing | Check `/public/uploads/` exists with write permissions. |
| 502 Bad Gateway | App crashed — run `pm2 restart placement-hub` |
| Admin login not working | Re-run `npm run seed` to recreate admin account. |

---

## Security Checklist

- [ ] Changed JWT_SECRET to a strong random string
- [ ] Changed JWT_REFRESH_SECRET to a different strong string  
- [ ] Set a strong ADMIN_PASSWORD
- [ ] Set NODE_ENV=production
- [ ] SSL certificate installed
- [ ] Nginx firewall rules configured
- [ ] MongoDB not exposed to internet (local only)
- [ ] Regular backups scheduled

---

**The Placement Hub** · Built with Next.js 14 + MongoDB + TypeScript
