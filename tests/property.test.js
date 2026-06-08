import app from '../app.js';
import { db } from '../src/models/db.js';

async function testProperty() {
  console.log('Starting Property Tests...');

  const testLandlord = {
    name: 'Test Landlord',
    email: `landlord_prop_${Date.now()}@test.com`,
    password: 'password123',
    role: 'landlord'
  };

  let token;
  let propertyId;

  try {
    // 1. Setup: Register and Login to get token
    console.log('Setting up: Registering Landlord...');
    const registerResponse = await fetch('http://localhost:3002/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testLandlord)
    });
    const registerData = await registerResponse.json();
    token = registerData.token;

    // 2. Test Create Property
    console.log('Testing Create Property...');
    const createResponse = await fetch('http://localhost:3002/api/properties', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        title: 'Luxury 3 Bedroom Flat',
        description: 'Beautiful flat in Lekki',
        price: 5000000,
        location: 'Lekki, Lagos',
        images: 'image1.jpg,image2.jpg'
      })
    });
    const createData = await createResponse.json();
    propertyId = createData.id;

    if (createResponse.status === 201 && createData.title === 'Luxury 3 Bedroom Flat') {
      console.log('✅ Property Creation Successful');
    } else {
      console.error('❌ Property Creation Failed', createData);
      process.exit(1);
    }

    // 3. Test Get All Properties (with filtering)
    console.log('Testing Get All Properties (Filter: Lekki)...');
    const getResponse = await fetch('http://localhost:3002/api/properties?location=Lekki');
    const getData = await getResponse.json();

    if (getData.length > 0 && getData[0].location.includes('Lekki')) {
      console.log('✅ Get All/Filter Successful');
    } else {
      console.error('❌ Get All/Filter Failed', getData);
      process.exit(1);
    }

    // 4. Test Update Property
    console.log('Testing Update Property...');
    const updateResponse = await fetch(`http://localhost:3002/api/properties/${propertyId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        price: 5500000
      })
    });
    const updateData = await updateResponse.json();

    if (updateResponse.status === 200 && updateData.price === 5500000) {
      console.log('✅ Property Update Successful');
    } else {
      console.error('❌ Property Update Failed', updateData);
      process.exit(1);
    }

    // 5. Test Delete Property
    console.log('Testing Delete Property...');
    const deleteResponse = await fetch(`http://localhost:3002/api/properties/${propertyId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (deleteResponse.status === 200) {
      console.log('✅ Property Deletion Successful');
    } else {
      console.error('❌ Property Deletion Failed');
      process.exit(1);
    }

    console.log('All Property Tests Passed!');
  } catch (error) {
    console.error('Test Error:', error);
    process.exit(1);
  } finally {
    await db.destroy();
  }
}

// Start server for testing
const server = app.listen(3002, async () => {
  await testProperty();
  server.close();
});
