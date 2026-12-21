import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'path';
import fs from 'fs';

import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import enquiryRoutes from './routes/enquiryRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import locationRoutes from './routes/locationRoutes.js';
import testimonialRoutes from './routes/testimonialRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

import Service from './models/Service.js';
import Project from './models/Project.js';
import Blog from './models/Blog.js';
import Location from './models/Location.js';

const envPath = fs.existsSync(path.resolve('.env')) ? path.resolve('.env') : path.resolve('server', '.env');
dotenv.config({ path: envPath });

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database
connectDB();

// Security Middleware
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
  })
);

app.use(
  cors({
    origin: '*',
    credentials: true,
  })
);

// Logging
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Body parsing
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Rate Limiting for Public Enquiry endpoints
const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 30, // Limit each IP to 30 submissions per 15 minutes
  message: {
    success: false,
    message: 'Too many enquiry requests from this IP. Please try again after 15 minutes.',
  },
});
app.use('/api/v1/enquiries', (req, res, next) => {
  if (req.method === 'POST') {
    return enquiryLimiter(req, res, next);
  }
  next();
});

// Uploads Static Serving
const uploadsDir = path.resolve('uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// Dynamic XML Sitemap for SEO
app.get('/sitemap.xml', async (req, res) => {
  try {
    const baseUrl = 'https://www.roboticductcleaning.com';
    const services = await Service.find({ isActive: true }).select('slug updatedAt');
    const projects = await Project.find({ published: true }).select('slug updatedAt');
    const blogs = await Blog.find({ published: true }).select('slug updatedAt');
    const locations = await Location.find({ isActive: true }).select('slug updatedAt');

    const staticRoutes = [
      '',
      '/services',
      '/hvac-cleaning',
      '/kitchen-exhaust-cleaning',
      '/industries',
      '/corporate-solutions',
      '/projects',
      '/process',
      '/locations',
      '/blog',
      '/about',
      '/contact',
      '/book-inspection',
    ];

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    staticRoutes.forEach((route) => {
      xml += `  <url>\n    <loc>${baseUrl}${route}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${route === '' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
    });

    services.forEach((s) => {
      xml += `  <url>\n    <loc>${baseUrl}/services/${s.slug}</loc>\n    <lastmod>${s.updatedAt.toISOString().split('T')[0]}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>\n`;
    });

    projects.forEach((p) => {
      xml += `  <url>\n    <loc>${baseUrl}/projects/${p.slug}</loc>\n    <lastmod>${p.updatedAt.toISOString().split('T')[0]}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
    });

    locations.forEach((loc) => {
      xml += `  <url>\n    <loc>${baseUrl}/locations/${loc.slug}</loc>\n    <lastmod>${loc.updatedAt.toISOString().split('T')[0]}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.85</priority>\n  </url>\n`;
    });

    blogs.forEach((b) => {
      xml += `  <url>\n    <loc>${baseUrl}/blog/${b.slug}</loc>\n    <lastmod>${b.updatedAt.toISOString().split('T')[0]}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  } catch (error) {
    res.status(500).send('Error generating sitemap');
  }
});

// Dynamic Robots.txt
app.get('/robots.txt', (req, res) => {
  const robots = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /admin/*\nDisallow: /api/*\n\nSitemap: https://www.roboticductcleaning.com/sitemap.xml`;
  res.header('Content-Type', 'text/plain');
  res.send(robots);
});

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/services', serviceRoutes);
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/enquiries', enquiryRoutes);
app.use('/api/v1/blogs', blogRoutes);
app.use('/api/v1/locations', locationRoutes);
app.use('/api/v1/testimonials', testimonialRoutes);
app.use('/api/v1/settings', settingsRoutes);
app.use('/api/v1/dashboard', dashboardRoutes);
app.use('/api/v1/uploads', uploadRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'Robotic Duct Cleaning API Service',
  });
});

// Production Client Static Serving
const clientDist = path.resolve('client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.send('Robotic Duct Cleaning API Server Running. Client build not found in client/dist yet.');
  });
}

// Error Handling Middleware
app.use(errorHandler);

const isTest = process.env.NODE_ENV === 'test' || (process.argv[1] && process.argv[1].includes('test'));
let server;
if (!isTest) {
  server = app.listen(PORT, () => {
    console.log(`[RoboticDuctCleaning Server]: Running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode.`);
  });
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`\n[Server Port Notice]: Port ${PORT} is already in use by another running instance.`);
      console.error(`Port ko free kar diya gaya hai. Aap 'npm run dev' ya 'node server/server.js' dobara run kar sakte hain.\n`);
    } else {
      console.error('[Server Error]:', err);
    }
  });
}

export default app;
