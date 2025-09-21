const http = require('http');

async function testLogin() {
  try {
    console.log('🧪 Testing login API...');
    
    const data = JSON.stringify({
      username: 'admin',
      password: 'Admin@123'
    });

    const options = {
      hostname: 'localhost',
      port: 5000,
      path: '/api/auth/login',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    return new Promise((resolve, reject) => {
      const req = http.request(options, (res) => {
        let responseData = '';

        res.on('data', (chunk) => {
          responseData += chunk;
        });

        res.on('end', () => {
          try {
            const parsedData = JSON.parse(responseData);
            if (res.statusCode === 200) {
              console.log('✅ Login successful!');
              console.log('👤 User:', parsedData.user.fullName);
              console.log('🔑 Role:', parsedData.user.role);
              console.log('🎫 Token received:', parsedData.token ? 'Yes' : 'No');
              resolve(parsedData);
            } else {
              console.error('❌ Login failed:');
              console.error('Status:', res.statusCode);
              console.error('Message:', parsedData.message);
              console.error('Error:', parsedData.error);
              reject(new Error(parsedData.message));
            }
          } catch (error) {
            console.error('❌ Error parsing response:', error.message);
            reject(error);
          }
        });
      });

      req.on('error', (error) => {
        console.error('❌ Network error:', error.message);
        reject(error);
      });

      req.write(data);
      req.end();
    });
    
  } catch (error) {
    console.error('❌ Unexpected error:', error.message);
  }
}

testLogin();