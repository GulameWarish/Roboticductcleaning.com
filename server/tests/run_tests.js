process.env.NODE_ENV = 'test';
import http from 'http';
import app from '../server.js';

const PORT = 5001;
let server;
let adminToken = '';
let testEnquiryId = '';

const request = (method, path, body = null, token = null) => {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const headers = {
      'Content-Type': 'application/json',
    };
    if (data) {
      headers['Content-Length'] = Buffer.byteLength(data);
    }
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(
      {
        hostname: 'localhost',
        port: PORT,
        path,
        method,
        headers,
      },
      (res) => {
        let responseBody = '';
        res.on('data', (chunk) => (responseBody += chunk));
        res.on('end', () => {
          try {
            const parsed = JSON.parse(responseBody);
            resolve({ status: res.statusCode, data: parsed });
          } catch (e) {
            resolve({ status: res.statusCode, raw: responseBody });
          }
        });
      }
    );

    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
};

const runAllTests = async () => {
  console.log('\n==================================================');
  console.log('   ROBOTICDUCTCLEANING.COM BACKEND TEST SUITE     ');
  console.log('==================================================\n');

  let passed = 0;
  let failed = 0;

  const assert = (condition, testName, details = '') => {
    if (condition) {
      console.log(`  [PASS] ${testName}`);
      passed++;
    } else {
      console.error(`  [FAIL] ${testName} ${details ? '- ' + details : ''}`);
      failed++;
    }
  };

  server = app.listen(PORT, async () => {
    try {
      // 1. Health check
      const health = await request('GET', '/api/health');
      assert(health.status === 200 && health.data?.status === 'healthy', 'API Health Check Endpoint');

      // 2. Auth: Bad credentials
      const badLogin = await request('POST', '/api/v1/auth/login', {
        email: 'admin@roboticductcleaning.com',
        password: 'WrongPassword',
      });
      assert(badLogin.status === 401, 'Auth Rejects Invalid Credentials');

      // 3. Auth: Valid credentials
      const goodLogin = await request('POST', '/api/v1/auth/login', {
        email: 'admin@roboticductcleaning.com',
        password: 'AdminPassword@2026',
      });
      assert(goodLogin.status === 200 && goodLogin.data?.token, 'Auth Login Succeeds & Returns JWT Token');
      adminToken = goodLogin.data?.token;

      // 4. Protected Route: /api/v1/auth/me
      const me = await request('GET', '/api/v1/auth/me', null, adminToken);
      assert(me.status === 200 && me.data?.user?.email === 'admin@roboticductcleaning.com', 'Protected /me Retrieves Current User Profile');

      // 5. Services: Public list
      const servicesRes = await request('GET', '/api/v1/services');
      assert(servicesRes.status === 200 && servicesRes.data?.services?.length >= 12, `Services API Returns Seeded Catalog (Found ${servicesRes.data?.services?.length})`);

      // 6. Services: Slug fetch
      const singleService = await request('GET', '/api/v1/services/commercial-hvac-duct-cleaning');
      assert(singleService.status === 200 && singleService.data?.service?.division === 'hvac', 'Service By Slug Returns Correct Division & Schema');

      // 7. Projects: Public list
      const projectsRes = await request('GET', '/api/v1/projects');
      assert(projectsRes.status === 200 && projectsRes.data?.projects?.length >= 5, `Projects API Returns Portfolio Items (Found ${projectsRes.data?.projects?.length})`);

      // 8. Locations: Public list
      const locationsRes = await request('GET', '/api/v1/locations');
      assert(locationsRes.status === 200 && locationsRes.data?.locations?.length >= 12, `Locations API Returns 12 Metro Hubs (Found ${locationsRes.data?.locations?.length})`);

      // 9. Blogs: Public list
      const blogsRes = await request('GET', '/api/v1/blogs');
      assert(blogsRes.status === 200 && blogsRes.data?.blogs?.length >= 3, `Blogs API Returns Published Articles (Found ${blogsRes.data?.blogs?.length})`);

      // 10. Settings: Public endpoint
      const settingsRes = await request('GET', '/api/v1/settings');
      assert(settingsRes.status === 200 && settingsRes.data?.settings?.companyName === 'Robotic Duct Cleaning', 'Settings API Returns Company Details');

      // 11. Enquiry: Submit new enquiry
      const enquirySubmission = await request('POST', '/api/v1/enquiries', {
        fullName: 'Rajendra Verma',
        companyName: 'ITC Hotels Division',
        mobileNumber: '+91 98990 12345',
        email: 'r.verma@itchotels.in',
        city: 'New Delhi',
        facilityType: 'Hotels and Resorts',
        serviceRequired: 'Commercial Kitchen Exhaust Cleaning',
        division: 'kitchen',
        projectDescription: 'Requesting on-site inspection for banquet kitchen exhaust and vertical grease riser.',
        source: 'Automated Test Harness',
      });
      assert(enquirySubmission.status === 201 && enquirySubmission.data?.enquiryId, `Enquiry Intake Generates Unique ID (${enquirySubmission.data?.enquiryId})`);
      testEnquiryId = enquirySubmission.data?.enquiry?._id;

      // 12. Dashboard: Admin Stats
      const dashboardRes = await request('GET', '/api/v1/dashboard/stats', null, adminToken);
      assert(dashboardRes.status === 200 && dashboardRes.data?.stats?.totalEnquiries > 0, 'Admin Dashboard Aggregates Pipeline Metrics');

      // 13. Pipeline Status Update
      const statusUpdate = await request(
        'PATCH',
        `/api/v1/enquiries/${testEnquiryId}/status`,
        { status: 'Inspection Scheduled', comment: 'Inspection confirmed via test runner' },
        adminToken
      );
      assert(statusUpdate.status === 200 && statusUpdate.data?.enquiry?.pipelineStatus === 'Inspection Scheduled', 'Admin Pipeline Transition to Inspection Scheduled');

      // 14. Internal Note Addition
      const noteRes = await request(
        'POST',
        `/api/v1/enquiries/${testEnquiryId}/notes`,
        { note: 'Test note: Client requested weekend execution.' },
        adminToken
      );
      assert(noteRes.status === 200 && noteRes.data?.internalNotes?.length > 0, 'Admin Appends Internal Tracking Note');

      // 15. XML Sitemap
      const sitemapRes = await request('GET', '/sitemap.xml');
      assert(sitemapRes.status === 200 && typeof sitemapRes.raw === 'string' && sitemapRes.raw.includes('<urlset'), 'Dynamic XML Sitemap Serves Valid XML');

      // 16. Robots.txt
      const robotsRes = await request('GET', '/robots.txt');
      assert(robotsRes.status === 200 && typeof robotsRes.raw === 'string' && robotsRes.raw.includes('Disallow: /admin'), 'Robots.txt Enforces Admin Protection & Sitemap Link');

      console.log('\n--------------------------------------------------');
      console.log(`RESULTS: ${passed} PASSED | ${failed} FAILED`);
      console.log('--------------------------------------------------\n');

      server.close(() => {
        process.exit(failed > 0 ? 1 : 0);
      });
    } catch (err) {
      console.error('Fatal Test Exception:', err);
      if (server) server.close();
      process.exit(1);
    }
  });
};

runAllTests();
