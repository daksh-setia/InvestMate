const { test, describe, before } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

// Set test environment variables
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test_jwt_secret_investmate_12345';

const app = require('../server');

let userToken = '';
let adminToken = '';
let sampleSchemeId = '';
let sampleCategoryId = '';

before(async () => {
  if (app.initPromise) {
    await app.initPromise;
  }
});

describe('INVESTMATE API Suite (Automated Backend Tests)', () => {

  test('1. GET /api/health should return 200 with healthy status', async () => {
    const res = await request(app).get('/api/health');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.status, 'healthy');
    assert.equal(res.body.platform, 'INVESTMATE Financial Awareness Backend');
  });

  test('2. POST /api/auth/register should create new citizen user and return JWT', async () => {
    const uniqueEmail = `farmer_${Date.now()}@investmate.in`;
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        fullName: 'Baldev Singh (Farmer)',
        email: uniqueEmail,
        password: 'Password@123',
        preferredLanguage: 'pa',
        role: 'user'
      });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.token, 'Token should be returned');
    assert.equal(res.body.data.user.fullName, 'Baldev Singh (Farmer)');
    assert.equal(res.body.data.user.role, 'user');
    assert.equal(res.body.data.user.password, undefined, 'Password must never be returned');

    userToken = res.body.data.token;
  });

  test('3. POST /api/auth/login should authenticate seeded admin and return JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@investmate.gov.in',
        password: 'Admin@Secure123'
      });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.token, 'Admin token should be generated');
    assert.equal(res.body.data.user.role, 'admin');

    adminToken = res.body.data.token;
  });

  test('3b. POST /api/auth/login should authenticate seeded citizen user and return JWT', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'citizen@investmate.gov.in',
        password: 'Citizen@Secure123'
      });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.token, 'Citizen token should be generated');
    assert.equal(res.body.data.user.role, 'user');
    assert.equal(res.body.data.user.email, 'citizen@investmate.gov.in');
  });

  test('4. POST /api/auth/login with invalid password should return 401', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@investmate.gov.in',
        password: 'IncorrectPassword'
      });

    assert.equal(res.status, 401);
    assert.equal(res.body.success, false);
    assert.match(res.body.message, /invalid/i);
  });

  test('5. GET /api/auth/profile with Bearer token should return user profile', async () => {
    const res = await request(app)
      .get('/api/auth/profile')
      .set('Authorization', `Bearer ${userToken}`);

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.data.fullName, 'Baldev Singh (Farmer)');
  });

  test('6. GET /api/auth/profile without token should return 401 Unauthorized', async () => {
    const res = await request(app).get('/api/auth/profile');

    assert.equal(res.status, 401);
    assert.equal(res.body.success, false);
  });

  test('7. GET /api/categories should return active categories list with scheme counts', async () => {
    const res = await request(app).get('/api/categories');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(Array.isArray(res.body.data), 'Data should be an array of categories');
    assert.ok(res.body.data.length >= 5, 'Should have at least 5 categories');
    assert.ok(res.body.data[0].schemesCount !== undefined, 'Should have schemesCount');

    sampleCategoryId = res.body.data[0]._id;
  });

  test('8. GET /api/schemes should return schemes with pagination metadata (Guest access)', async () => {
    const res = await request(app).get('/api/schemes?page=1&limit=5');

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(Array.isArray(res.body.data));
    assert.ok(res.body.data.length > 0);
    assert.ok(res.body.meta.total > 0);
    assert.equal(res.body.meta.page, 1);
    assert.equal(res.body.meta.limit, 5);

    sampleSchemeId = res.body.data[0]._id;
  });

  test('9. GET /api/schemes?lite=true should return compact payload for low bandwidth', async () => {
    const res = await request(app).get('/api/schemes?lite=true&limit=3');

    assert.equal(res.status, 200);
    assert.ok(res.body.data.length > 0);
    const first = res.body.data[0];
    assert.ok(first.name);
    assert.ok(first.shortDescription);
    assert.equal(first.detailedExplanation, undefined, 'Detailed explanation omitted in lite mode');
  });

  test('10. GET /api/schemes/search?q=kisan should return PM-KISAN scheme', async () => {
    const res = await request(app).get('/api/schemes/search?q=kisan');

    assert.equal(res.status, 200);
    assert.ok(res.body.data.length > 0);
    const found = res.body.data.some((s) => s.name.includes('PM-KISAN'));
    assert.ok(found, 'Should find PM-KISAN');
  });

  test('11. GET /api/schemes/:id should return full scheme with Fine-Print transparency details', async () => {
    const res = await request(app).get(`/api/schemes/${sampleSchemeId}`);

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.finePrint, 'Fine print disclosure must exist');
    assert.ok(res.body.data.finePrint.lockInPeriod, 'Lock-in period must be disclosed');
    assert.ok(res.body.data.finePrint.exitPenalties, 'Exit penalties must be disclosed');
    assert.ok(res.body.data.finePrint.hiddenCharges, 'Hidden charges must be disclosed');
    assert.ok(Array.isArray(res.body.data.finePrint.importantWarnings), 'Warnings must be present');
  });

  test('12. GET /api/documents/:schemeId should return document checklist & guidelines', async () => {
    const res = await request(app).get(`/api/documents/${sampleSchemeId}`);

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(Array.isArray(res.body.data.documents), 'Documents list must be an array');
    assert.ok(res.body.data.documents.length > 0, 'Should have document items');
    assert.ok(res.body.data.documents[0].preparationInstructions, 'Must have preparation instructions');
    assert.ok(Array.isArray(res.body.data.preparationGuidelines), 'Must have general preparation guidelines');
  });

  test('13. GET /api/admin/stats with Admin token should return dashboard metrics', async () => {
    const res = await request(app)
      .get('/api/admin/stats')
      .set('Authorization', `Bearer ${adminToken}`);

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.ok(res.body.data.overview.totalSchemes > 0);
    assert.ok(res.body.data.overview.totalCategories > 0);
  });

  test('14. GET /api/admin/stats with regular citizen token should return 403 Forbidden', async () => {
    const res = await request(app)
      .get('/api/admin/stats')
      .set('Authorization', `Bearer ${userToken}`);

    assert.equal(res.status, 403);
    assert.equal(res.body.success, false);
    assert.match(res.body.message, /forbidden/i);
  });

  test('15. GET /api/schemes/non-existent-id should return 404', async () => {
    const res = await request(app).get('/api/schemes/non-existent-id-9999');

    assert.equal(res.status, 404);
    assert.equal(res.body.success, false);
  });

  test('16. PUT /api/schemes/:id/fine-print with Admin token should update fine-print details', async () => {
    const res = await request(app)
      .put(`/api/schemes/${sampleSchemeId}/fine-print`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        lockInPeriod: 'Updated verified lock-in: None',
        hiddenCharges: '₹0 (Verified 100% Free)'
      });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
  });

  test('17. POST /api/chat should answer scheme query in English with matchedSchemes', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ message: 'PM-KISAN details', lang: 'en' });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.match(res.body.data.reply, /PM-KISAN/i);
    assert.ok(Array.isArray(res.body.data.matchedSchemes) && res.body.data.matchedSchemes.length > 0);
  });

  test('18. POST /api/chat should answer in Hindi when lang is hi', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ message: 'कौन से दस्तावेज़ चाहिए?', lang: 'hi' });

    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.match(res.body.data.reply, /दस्तावेज़/);
  });

  test('19. POST /api/chat with empty message should return 400', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ message: '   ', lang: 'en' });

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
  });

  test('20. POST /api/chat should give distinct answers for eligibility vs documents vs FD and avoid substring false matches', async () => {
    const eligRes = await request(app)
      .post('/api/chat')
      .send({ message: 'which eligibility and income limit for PM-KISAN', lang: 'en' });
    const docsRes = await request(app)
      .post('/api/chat')
      .send({ message: 'which documents are needed for PM-KISAN', lang: 'en' });
    const fdRes = await request(app)
      .post('/api/chat')
      .send({ message: 'What is FD?', lang: 'en' });
    const followUpRes = await request(app)
      .post('/api/chat')
      .send({ message: 'how to apply?', lang: 'en', contextSchemeId: eligRes.body.data.contextSchemeId });

    assert.equal(eligRes.status, 200);
    assert.match(eligRes.body.data.reply, /Eligibility Criteria/i);
    assert.match(eligRes.body.data.reply, /Income Limit/i);
    assert.match(docsRes.body.data.reply, /Required Documents/i);
    assert.notEqual(eligRes.body.data.reply, docsRes.body.data.reply);
    assert.match(fdRes.body.data.reply, /Fixed Deposit/i);
    assert.match(followUpRes.body.data.reply, /How to Apply/i);
  });

  test('21. Schemes & Documents should include all 10 schemes (incl. PMAY & MGNREGA) with Hindi translations', async () => {
    const res = await request(app).get('/api/schemes?limit=20');
    assert.equal(res.status, 200);
    const schemes = res.body.data;
    assert.ok(schemes.length >= 10, `Expected at least 10 schemes, got ${schemes.length}`);
    assert.ok(schemes.some((s) => s.categoryName === 'Housing'), 'Missing Housing scheme');
    assert.ok(schemes.some((s) => s.categoryName === 'Employment'), 'Missing Employment scheme');
    for (const s of schemes) {
      assert.ok(s.eligibilityCriteria?.workSector, `${s.name} missing workSector`);
      assert.ok(s.eligibilityCriteria?.incomeLimit, `${s.name} missing incomeLimit`);
      assert.ok(s.eligibilityCriteria?.eligiblePersons, `${s.name} missing eligiblePersons`);
      assert.ok(s.translations?.hi?.name, `${s.name} missing Hindi name`);
      assert.ok(s.translations?.hi?.shortDescription, `${s.name} missing Hindi shortDescription`);
      assert.ok(s.translations?.hi?.eligibilityCriteria?.incomeLimit, `${s.name} missing Hindi incomeLimit`);
    }

    const docRes = await request(app).get(`/api/documents/${schemes[0]._id}`);
    assert.equal(docRes.status, 200);
    assert.ok(docRes.body.data.documents[0].hi?.name, 'Document checklist item missing Hindi translation');
  });

  test('22. Admin POST /api/schemes with categoryName and PUT /api/schemes/:id should create and edit scheme', async () => {
    const createRes = await request(app)
      .post('/api/schemes')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'PM Vishwakarma Test Scheme',
        categoryName: 'Employment',
        shortDescription: 'Support for traditional artisans and craftspeople.',
        detailedExplanation: 'Provides toolkit and collateral-free support.',
        benefits: ['Skill training support'],
        requiredDocuments: ['Aadhaar Card'],
        officialPortalUrl: 'https://pmvishwakarma.gov.in'
      });

    assert.equal(createRes.status, 201);
    const newId = createRes.body.data._id;

    const editRes = await request(app)
      .put(`/api/schemes/${newId}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        shortDescription: 'Updated artisan support description.'
      });

    assert.equal(editRes.status, 200);
    assert.equal(editRes.body.data.shortDescription, 'Updated artisan support description.');
  });

});
