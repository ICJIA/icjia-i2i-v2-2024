#!/usr/bin/env node

const http = require('http');

const SERVER_URL = 'http://localhost:8000';
const MAX_ATTEMPTS = 30;
const RETRY_DELAY = 2000; // 2 seconds

async function checkServer() {
  return new Promise((resolve) => {
    const req = http.get(SERVER_URL, (res) => {
      resolve(res.statusCode === 200);
    });
    
    req.on('error', () => {
      resolve(false);
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function waitForServer() {
  console.log('🔍 Waiting for development server to be ready...');
  
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const isReady = await checkServer();
    
    if (isReady) {
      console.log(`✅ Development server is ready! (attempt ${attempt}/${MAX_ATTEMPTS})`);
      return true;
    }
    
    console.log(`⏳ Server not ready yet... (attempt ${attempt}/${MAX_ATTEMPTS})`);
    
    if (attempt < MAX_ATTEMPTS) {
      await new Promise(resolve => setTimeout(resolve, RETRY_DELAY));
    }
  }
  
  console.log('❌ Development server did not become ready within the timeout period');
  return false;
}

if (require.main === module) {
  waitForServer().then(ready => {
    process.exit(ready ? 0 : 1);
  });
}

module.exports = { waitForServer };
