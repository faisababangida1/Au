import app from '../app.js';
import { db } from '../src/models/db.js';

async function testAuth() {
  console.log('Starting Auth Tests...');

  const testUser = {
    name: 'Test Landlord',
    email: `landlord_${Date.now()}@test.com`,
    password: 'password123',
    role: 'landlord'
  };

  try {
    // 1. Test Registration
    console.log('Testing Registration...');
    const registerResponse = await fetch('http://localhost:3001/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testUser)
    });
    const registerData = await registerResponse.json();

    if (registerResponse.status === 201 && registerData.token) {
      console.log('✅ Registration Successful');
    } else {
      console.error('❌ Registration Failed', registerData);
      process.exit(1);
    }

    // 2. Test Login
    console.log('Testing Login...');
    const loginResponse = await fetch('http://localhost:3001/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: testUser.email,
        password: testUser.password
      })
    });
    const loginData = await loginResponse.json();

    if (loginResponse.status === 200 && loginData.token) {
      console.log('✅ Login Successful');
    } else {
      console.error('❌ Login Failed', loginData);
      process.exit(1);
    }

    console.log('All Auth Tests Passed!');
  } catch (error) {
    console.error('Test Error:', error);
    process.exit(1);
  } finally {
    await db.destroy();
  }
}

// Start server for testing on a different port
const server = app.listen(3001, async () => {
  await testAuth();
  server.close();
});
