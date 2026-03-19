const { ActivityType } = require('discord.js');
const logger = require('../utils/logger');
const { startVoiceXpTracker } = require('../modules/leveling');
const { startPunishmentChecker } = require('../modules/moderation');
const { startReminderChecker } = require('../modules/reminders');
const { startStatsUpdater } = require('../modules/statsChannels');

module.exports = {
  name: 'ready',
  once: true,
  async execute(client) {
    logger.info(`✅ Logged in as ${client.user.tag}`);
    logger.info(`📊 Serving ${client.guilds.cache.size} guilds | ${client.users.cache.size} users`);

    // Set bot activity
    const activities = [
      { name: '/help | ProBot', type: ActivityType.Watching },
      { name: `${client.guilds.cache.size} servers`, type: ActivityType.Watching },
      { name: 'your server 🛡️', type: ActivityType.Watching },
    ];

    let activityIndex = 0;
    const updateActivity = () => {
      client.user.setPresence({
        activities: [activities[activityIndex % activities.length]],
        status: 'online',
      });
      activityIndex++;
    };

    updateActivity();
    setInterval(updateActivity, 30000);

    // Start background tasks
    startVoiceXpTracker(client);
    startPunishmentChecker(client);
    startReminderChecker(client);
    startStatsUpdater(client);
  },
};
