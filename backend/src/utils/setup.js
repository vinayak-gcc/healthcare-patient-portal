const { initializeDatabase } = require('./database');
const logger = require('../utils/logger');

async function setupDatabase() {
  try {
    console.log('🔧 Setting up database...');
    
    await initializeDatabase();
    
    console.log('✅ Database setup completed successfully!');
    console.log('📋 Tables created:');
    console.log('   - documents (id, filename, filepath, filesize, uploaded_at)');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Database setup failed:', error.message);
    logger.error('Database setup failed:', error);
    process.exit(1);
  }
}

setupDatabase();