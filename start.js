// Railway entry point — runs both bot and dashboard in same process
require('dotenv').config();
const logger = require('./src/utils/logger');

logger.info('🚀 Starting d1z Bot + Dashboard...');

// Start dashboard
require('./dashboard/server');

// Start bot after short delay
setTimeout(() => {
  require('./src/index');
}, 1000);
