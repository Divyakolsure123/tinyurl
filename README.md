# TinyLink - URL Shortener App

A modern, full-stack URL shortening service built with **Next.js 16**, **TypeScript**, **React 19**, **MongoDB**, and **Tailwind CSS**. Deploy on Vercel for lightning-fast redirects with automatic analytics tracking.

## Features

- ✅ **Create Short Links** - Generate short codes automatically or use custom aliases (6-8 characters)
- ✅ **Click Tracking** - Automatic click counting for each link
- ✅ **Link Management Dashboard** - View, search, copy, and delete links
- ✅ **Detailed Stats Page** - Analytics for individual links
- ✅ **302 Redirects** - Temporary redirects preserve SEO
- ✅ **Error Handling** - Proper HTTP status codes (404, 409, 500)
- ✅ **API Endpoints** - RESTful API for programmatic access
- ✅ **Health Check** - `/healthz` endpoint for monitoring

## Prerequisites

Before getting started, make sure you have:

- **Node.js** 18+ (or use `nvm` for version management)
- **npm** or **yarn** package manager
- **MongoDB** database (Atlas, local instance, or other MongoDB provider)
- **Git** (for cloning or version control)

## Installation

### 1. Clone or Download the Project

\`\`\`bash
# If using git
git clone <your-repo-url>
cd url-shortener

# Or download and extract the ZIP file
unzip my-v0-project.zip
cd my-v0-project
\`\`\`

### 2. Install Dependencies

\`\`\`bash
npm install
\`\`\`

This will install all required packages from `package.json`:
- Next.js 16, React 19, TypeScript
- shadcn/ui components (Radix UI)
- Tailwind CSS v4
- MongoDB driver
- React Hook Form + Zod validation
- And 30+ UI component libraries

**Installation time:** ~2-3 minutes (depending on internet speed)

### 3. Set Up Environment Variables

Create a `.env.local` file in the project root (copy from `.env.example`):

\`\`\`bash
cp .env.example .env.local
\`\`\`

Edit `.env.local` and configure:

\`\`\`env
# MongoDB Connection String
# ⚠️ REQUIRED: Get from MongoDB Atlas or your MongoDB provider
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?retryWrites=true&w=majority

# Application URL (for redirect links)
NEXT_PUBLIC_APP_URL=http://localhost:3000
\`\`\`

#### Getting a MongoDB Connection String

**Option 1: MongoDB Atlas (Recommended - Free Tier Available)**

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new project and cluster
4. Click "Connect" and select "Drivers"
5. Copy the connection string
6. Replace `<username>:<password>` with your credentials

**Option 2: Local MongoDB**

\`\`\`env
MONGODB_URI=mongodb://localhost:27017/url-shortener
\`\`\`

Make sure MongoDB is running locally (`mongod` service)

### 4. Run the Development Server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

✅ The app is now running! You should see:
- Dashboard with link creation form
- Link management table
- Links are automatically saved to MongoDB

### 5. (Optional) Build for Production

\`\`\`bash
# Build the application
npm run build

# Start production server
npm start
\`\`\`

Production build will be optimized for deployment.

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx                    # Homepage/Dashboard
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global Tailwind styles
│   ├── [code]/page.tsx            # Redirect page (dynamic)
│   ├── code/[code]/page.tsx       # Stats page for specific link
│   └── api/
│       ├── links/                 # Link CRUD endpoints
│       │   ├── route.ts          # POST (create), GET (list)
│       │   └── [code]/route.ts   # GET (stats), DELETE
│       └── healthz/route.ts       # Health check endpoint
├── components/
│   ├── dashboard.tsx              # Main dashboard layout
│   ├── link-form.tsx              # Create link form
│   ├── link-table.tsx             # Links table with actions
│   ├── stats-page.tsx             # Link statistics
│   ├── theme-provider.tsx         # Dark/light theme
│   └── ui/                        # shadcn/ui components
├── lib/
│   ├── mongodb.ts                 # MongoDB connection & helpers
│   ├── types.ts                   # TypeScript interfaces
│   ├── validation.ts              # Zod schemas
│   └── utils.ts                   # Utility functions
├── hooks/
│   ├── use-mobile.ts              # Mobile detection hook
│   └── use-toast.ts               # Toast notification hook
├── package.json                   # Dependencies & scripts
├── tsconfig.json                  # TypeScript config
├── next.config.mjs                # Next.js config
└── README.md                      # This file
\`\`\`

## API Documentation

### Create Link

**POST** `/api/links`

\`\`\`json
Request Body:
{
  "original_url": "https://example.com/very/long/url",
  "code": "mylink"  // Optional, auto-generated if not provided
}

Response (201):
{
  "_id": "507f1f77bcf86cd799439011",
  "original_url": "https://example.com/very/long/url",
  "code": "mylink",
  "clicks": 0,
  "created_at": "2024-11-19T10:00:00.000Z",
  "short_url": "http://localhost:3000/mylink"
}

Response (409 - Conflict):
{
  "error": "Code already exists"
}
\`\`\`

### Get All Links

**GET** `/api/links?search=query`

\`\`\`json
Response (200):
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "original_url": "https://example.com",
    "code": "abc123",
    "clicks": 42,
    "created_at": "2024-11-19T10:00:00.000Z",
    "short_url": "http://localhost:3000/abc123"
  }
]
\`\`\`

### Get Link Stats

**GET** `/api/links/:code`

\`\`\`json
Response (200):
{
  "_id": "507f1f77bcf86cd799439011",
  "original_url": "https://example.com",
  "code": "abc123",
  "clicks": 42,
  "created_at": "2024-11-19T10:00:00.000Z",
  "short_url": "http://localhost:3000/abc123"
}

Response (404):
{
  "error": "Link not found"
}
\`\`\`

### Delete Link

**DELETE** `/api/links/:code`

\`\`\`json
Response (200):
{
  "message": "Link deleted successfully"
}

Response (404):
{
  "error": "Link not found"
}
\`\`\`

### Health Check

**GET** `/healthz`

\`\`\`json
Response (200):
{
  "status": "ok",
  "database": "connected"
}
\`\`\`

## Usage Examples

### Create a Short Link (Via UI)

1. Enter your long URL in the form
2. (Optional) Enter a custom code
3. Click "Shorten URL"
4. Copy the short link

### Create a Short Link (Via API)

\`\`\`bash
curl -X POST http://localhost:3000/api/links \
  -H "Content-Type: application/json" \
  -d '{
    "original_url": "https://github.com/example",
    "code": "gh-example"
  }'
\`\`\`

### Visit a Short Link

\`\`\`
http://localhost:3000/gh-example
# Redirects to https://github.com/example
\`\`\`

### View Statistics

Visit `http://localhost:3000/code/gh-example` to see click analytics.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel.com](https://vercel.com)
3. Import your GitHub repository
4. Add environment variables in project settings:
   - `MONGODB_URI`
   - `NEXT_PUBLIC_APP_URL` (use your Vercel domain)
5. Deploy!

### Environment Variables for Production

\`\`\`env
# Use your MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/?retryWrites=true&w=majority

# Use your Vercel domain
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
\`\`\`

## Available Scripts

\`\`\`bash
npm run dev       # Start development server (hot reload)
npm run build     # Create optimized production build
npm start         # Start production server
npm run lint      # Run ESLint to check code quality
\`\`\`

## Technologies Used

| Category | Technology |
|----------|-----------|
| **Frontend** | React 19, Next.js 16, TypeScript |
| **Styling** | Tailwind CSS v4, shadcn/ui (30+ components) |
| **Database** | MongoDB (NoSQL) |
| **Forms** | React Hook Form, Zod validation |
| **UI Components** | Radix UI, Lucide Icons |
| **Utilities** | date-fns, clsx, next-themes |
| **Deployment** | Vercel (recommended) |

## Troubleshooting

### "MONGODB_URI is not set"

**Solution:** Make sure `.env.local` exists and contains `MONGODB_URI`

\`\`\`bash
# Check if file exists
cat .env.local

# Or copy from example
cp .env.example .env.local
# Then edit the file and add your MongoDB connection string
\`\`\`

### "Cannot connect to MongoDB"

**Solutions:**

1. Verify your connection string is correct
2. Check MongoDB Atlas firewall allows your IP
3. Ensure credentials have proper permissions
4. Test the connection string in MongoDB Compass

### "Port 3000 is already in use"

\`\`\`bash
# Run on different port
npm run dev -- -p 3001
\`\`\`

### "Module not found" errors

\`\`\`bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
\`\`\`

## Performance & Best Practices

- **Redirects:** Uses 302 temporary redirects for SEO
- **Click Tracking:** Incremental updates preserve database performance
- **Caching:** Links are cached in browser for faster navigation
- **Validation:** Client-side + server-side validation
- **Error Handling:** Comprehensive error messages
- **Security:** MongoDB injection prevention via driver

## Support & Contributing

For issues, questions, or improvements:

1. Check the troubleshooting section above
2. Review the API documentation
3. Check MongoDB connection settings
4. Inspect browser console for client-side errors

## License

This project is open source and available under the MIT License.

---

**Happy URL shortening! 🚀**
