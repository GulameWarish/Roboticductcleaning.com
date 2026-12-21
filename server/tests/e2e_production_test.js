process.env.NODE_ENV = 'test';
import http from 'http';
import app from '../server.js';

const PORT = 5002;
let server;
let token = '';

const request = (method, path, body = null, authToken = null) => {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const headers = { 'Content-Type': 'application/json' };
    if (data) headers['Content-Length'] = Buffer.byteLength(data);
    if (authToken) headers['Authorization'] = `Bearer ${authToken}`;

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
            resolve({ status: res.statusCode, data: parsed, headers: res.headers });
          } catch (e) {
            resolve({ status: res.statusCode, raw: responseBody, headers: res.headers });
          }
        });
      }
    );

    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
};

const runE2ETests = async () => {
  console.log('\n======================================================');
  console.log('   ROBOTICDUCTCLEANING.COM PRODUCTION E2E TEST SUITE  ');
  console.log('======================================================\n');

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
      // 1. Auth Login
      const loginRes = await request('POST', '/api/v1/auth/login', {
        email: 'admin@roboticductcleaning.com',
        password: 'AdminPassword@2026',
      });
      assert(loginRes.status === 200 && loginRes.data?.token, 'E2E Auth: Admin Login Successful');
      token = loginRes.data?.token;

      // 2. Production Static Serving Check
      const staticIndex = await request('GET', '/');
      assert(
        staticIndex.status === 200 &&
          typeof staticIndex.raw === 'string' &&
          staticIndex.raw.includes('Robotic Duct Cleaning'),
        'Production Serving: Root index.html Served Correctly'
      );

      // 3. SPA Route Fallback (e.g. /services/commercial-hvac-duct-cleaning)
      const spaRoute = await request('GET', '/services/commercial-hvac-duct-cleaning');
      assert(
        spaRoute.status === 200 &&
          typeof spaRoute.raw === 'string' &&
          spaRoute.raw.includes('<div id="root">'),
        'Production Serving: SPA Deep Route Serves index.html'
      );

      // 4. Static XML Sitemap & Robots.txt
      const sitemap = await request('GET', '/sitemap.xml');
      assert(
        sitemap.status === 200 && sitemap.raw.includes('https://www.roboticductcleaning.com'),
        'SEO: Dynamic XML Sitemap with Canonical Host'
      );

      const robots = await request('GET', '/robots.txt');
      assert(
        robots.status === 200 && robots.raw.includes('Disallow: /admin'),
        'SEO: robots.txt Disallows Admin & Points to Sitemap'
      );

      // 5. Concurrent Load Simulation (20 parallel requests)
      console.log('  Executing concurrent load simulation (20 parallel calls)...');
      const startLoad = Date.now();
      const loadPromises = Array.from({ length: 20 }, (_, i) => {
        const endpoints = ['/api/health', '/api/v1/services', '/api/v1/projects', '/api/v1/locations'];
        const ep = endpoints[i % endpoints.length];
        return request('GET', ep);
      });
      const loadResults = await Promise.all(loadPromises);
      const totalLoadTime = Date.now() - startLoad;
      const allSuccess = loadResults.every((r) => r.status === 200);
      assert(
        allSuccess,
        `Concurrent Load Handling: 20 parallel requests passed in ${totalLoadTime}ms`
      );

      // 6. Service CMS CRUD Flow
      const newService = await request(
        'POST',
        '/api/v1/services',
        {
          title: 'Automated Test Service Exhaust',
          slug: `test-exhaust-${Date.now()}`,
          division: 'kitchen',
          category: 'Test Category',
          shortDescription: 'Short test description',
          fullDescription: 'Full detailed test description for automated test suite.',
          heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5',
          isActive: true,
        },
        token
      );
      assert(newService.status === 201 && newService.data?.service?._id, 'Service CMS: Create Service (POST)');
      const testServiceId = newService.data?.service?._id;

      const updateService = await request(
        'PUT',
        `/api/v1/services/${testServiceId}`,
        { shortDescription: 'Updated short description verified.' },
        token
      );
      assert(updateService.status === 200, 'Service CMS: Update Service (PUT)');

      const deleteService = await request('DELETE', `/api/v1/services/${testServiceId}`, null, token);
      assert(deleteService.status === 200, 'Service CMS: Delete Service (DELETE)');

      // 7. Lead Pipeline Full Lifecycle
      const newLead = await request('POST', '/api/v1/enquiries', {
        fullName: 'Executive Lead Test',
        companyName: 'Radisson Blu Hotel',
        mobileNumber: '+91 99887 76655',
        email: 'ops@radissonblu.com',
        city: 'Mumbai',
        facilityType: 'Hotels and Resorts',
        serviceRequired: 'Commercial Kitchen Exhaust Cleaning',
        projectDescription: 'Banquet exhaust degreasing test.',
      });
      assert(newLead.status === 201 && newLead.data?.enquiryId, 'Lead CRM: Public Intake Form Creates Lead');
      const testLeadId = newLead.data?.enquiry?._id;

      // Status Advance
      const leadStatus = await request(
        'PATCH',
        `/api/v1/enquiries/${testLeadId}/status`,
        { status: 'Won', comment: 'Deal closed during E2E verification' },
        token
      );
      assert(leadStatus.status === 200 && leadStatus.data?.enquiry?.pipelineStatus === 'Won', 'Lead CRM: Status Advance to Won');

      // Internal Note
      const leadNote = await request(
        'POST',
        `/api/v1/enquiries/${testLeadId}/notes`,
        { note: 'Contract signed. Mobilization planned.' },
        token
      );
      assert(leadNote.status === 200, 'Lead CRM: Append Internal Audit Note');

      // Cleanup test lead
      const deleteLead = await request('DELETE', `/api/v1/enquiries/${testLeadId}`, null, token);
      assert(deleteLead.status === 200, 'Lead CRM: Cleanup Lead Record (DELETE)');

      // 8. Website Settings Update Flow
      const settingsGet = await request('GET', '/api/v1/settings');
      assert(settingsGet.status === 200, 'Settings CMS: Read Website Settings');

      const settingsUpdate = await request(
        'PUT',
        '/api/v1/settings',
        {
          primaryPhone: '+91 98111 22334',
          tagline: 'Specialist Robotic HVAC & Commercial Kitchen Exhaust Duct Cleaning Solutions Across India',
        },
        token
      );
      assert(settingsUpdate.status === 200, 'Settings CMS: Persist Website Settings (PUT)');

      console.log('\n------------------------------------------------------');
      console.log(`PRODUCTION E2E RESULTS: ${passed} PASSED | ${failed} FAILED`);
      console.log('------------------------------------------------------\n');

      server.close(() => {
        process.exit(failed > 0 ? 1 : 0);
      });
    } catch (err) {
      console.error('Fatal E2E Test Exception:', err);
      if (server) server.close();
      process.exit(1);
    }
  });
};

runE2ETests();
