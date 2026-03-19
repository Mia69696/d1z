const mongoose = require('mongoose');

// ─── Guild Settings ──────────────────────────────────────────────────────────
const GuildSchema = new mongoose.Schema({
  guildId: { type: String, required: true, unique: true },
  prefix: { type: String, default: '!' },
  language: { type: String, default: 'en' },

  // Welcome System
  welcome: {
    enabled: { type: Boolean, default: false },
    channelId: String,
    message: { type: String, default: 'Welcome {user} to {server}!' },
    imageEnabled: { type: Boolean, default: true },
    backgroundUrl: String,
    backgroundColor: { type: String, default: '#2c2f33' },
    textColor: { type: String, default: '#ffffff' },
    avatarBorderColor: { type: String, default: '#7289da' },
    subtitleText: { type: String, default: 'You are member #{count}' },
  },

  // Goodbye System
  goodbye: {
    enabled: { type: Boolean, default: false },
    channelId: String,
    message: { type: String, default: 'Goodbye {user}, we\'ll miss you!' },
  },

  // Leveling System
  leveling: {
    enabled: { type: Boolean, default: true },
    xpPerMessage: { type: Number, default: 15 },
    xpCooldown: { type: Number, default: 60 },
    voiceXpPerMinute: { type: Number, default: 5 },
    levelUpMessage: { type: Boolean, default: true },
    levelUpChannelId: String,
    levelUpText: { type: String, default: 'Congrats {user}, you reached level {level}! 🎉' },
    roleRewards: [{ level: Number, roleId: String }],
    ignoredChannels: [String],
    ignoredRoles: [String],
    noXpRoles: [String],
  },

  // Auto-Moderation
  automod: {
    enabled: { type: Boolean, default: false },
    logChannelId: String,
    antiSpam: {
      enabled: { type: Boolean, default: false },
      threshold: { type: Number, default: 5 },
      timeWindow: { type: Number, default: 5000 },
      action: { type: String, default: 'mute', enum: ['warn', 'mute', 'kick', 'ban'] },
      muteDuration: { type: Number, default: 10 },
    },
    antiMassMention: {
      enabled: { type: Boolean, default: false },
      threshold: { type: Number, default: 5 },
      action: { type: String, default: 'mute' },
    },
    badWords: {
      enabled: { type: Boolean, default: false },
      words: [String],
      action: { type: String, default: 'delete' },
    },
    antiLinks: {
      enabled: { type: Boolean, default: false },
      whitelistedDomains: [String],
      action: { type: String, default: 'delete' },
    },
    antiInvites: {
      enabled: { type: Boolean, default: false },
      action: { type: String, default: 'delete' },
    },
    antiCaps: {
      enabled: { type: Boolean, default: false },
      threshold: { type: Number, default: 70 },
      minLength: { type: Number, default: 10 },
      action: { type: String, default: 'delete' },
    },
    antiDuplicate: {
      enabled: { type: Boolean, default: false },
      threshold: { type: Number, default: 3 },
      action: { type: String, default: 'mute' },
    },
    ignoredChannels: [String],
    ignoredRoles: [String],
    bypassRoles: [String],
  },

  // Anti-Raid
  antiRaid: {
    enabled: { type: Boolean, default: false },
    joinThreshold: { type: Number, default: 10 },
    joinTimeWindow: { type: Number, default: 10000 },
    action: { type: String, default: 'lockdown', enum: ['lockdown', 'ban', 'kick'] },
    lockdownChannels: [String],
    whitelistedRoles: [String],
    alertChannelId: String,
  },

  // Logging
  logging: {
    enabled: { type: Boolean, default: false },
    channelId: String,
    events: {
      messageDelete: { type: Boolean, default: true },
      messageEdit: { type: Boolean, default: true },
      memberJoin: { type: Boolean, default: true },
      memberLeave: { type: Boolean, default: true },
      memberBan: { type: Boolean, default: true },
      memberUnban: { type: Boolean, default: true },
      roleCreate: { type: Boolean, default: false },
      roleDelete: { type: Boolean, default: false },
      roleUpdate: { type: Boolean, default: false },
      channelCreate: { type: Boolean, default: false },
      channelDelete: { type: Boolean, default: false },
      voiceJoin: { type: Boolean, default: true },
      voiceLeave: { type: Boolean, default: true },
      voiceMove: { type: Boolean, default: false },
      nicknameChange: { type: Boolean, default: false },
      memberRoleUpdate: { type: Boolean, default: true },
      inviteCreate: { type: Boolean, default: false },
      inviteDelete: { type: Boolean, default: false },
    },
  },

  // Reaction Roles
  reactionRoles: [{
    messageId: String,
    channelId: String,
    emoji: String,
    roleId: String,
    description: String,
  }],

  // Self-Assignable Roles
  selfRoles: [{
    roleId: String,
    description: String,
  }],

  // Music Settings
  music: {
    enabled: { type: Boolean, default: true },
    djRoleId: String,
    maxQueueLength: { type: Number, default: 100 },
    defaultVolume: { type: Number, default: 50 },
  },

  // Ticket System
  tickets: {
    enabled: { type: Boolean, default: false },
    categoryId: String,
    supportRoleId: String,
    logChannelId: String,
    transcriptChannelId: String,
  },

  // Moderation settings
  moderation: {
    muteRoleId: String,
    modLogChannelId: String,
    dmOnPunish: { type: Boolean, default: true },
  },

  // Stats channels
  statsChannels: {
    enabled: { type: Boolean, default: false },
    memberCountChannelId: String,
    botCountChannelId: String,
    onlineCountChannelId: String,
  },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// ─── User Level Data ─────────────────────────────────────────────────────────
const UserLevelSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  guildId: { type: String, required: true },
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 0 },
  totalXp: { type: Number, default: 0 },
  voiceXp: { type: Number, default: 0 },
  messageCount: { type: Number, default: 0 },
  lastXpGain: { type: Date, default: null },
  lastVoiceJoin: { type: Date, default: null },
  rank: { type: Number, default: 0 },
  backgroundCard: String,
  cardColor: { type: String, default: '#7289da' },
  updatedAt: { type: Date, default: Date.now },
});
UserLevelSchema.index({ guildId: 1, xp: -1 });
UserLevelSchema.index({ userId: 1, guildId: 1 }, { unique: true });

// ─── Global User Profile ─────────────────────────────────────────────────────
const UserProfileSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  bio: { type: String, default: '' },
  reputation: { type: Number, default: 0 },
  lastRepGiven: { type: Date, default: null },
  repReceived: [{
    fromUserId: String,
    timestamp: Date,
  }],
  badges: [String],
  favoriteColor: { type: String, default: '#7289da' },
  socialLinks: {
    twitter: String,
    github: String,
    website: String,
  },
  commandsUsed: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

// ─── Mod Action Log ──────────────────────────────────────────────────────────
const ModActionSchema = new mongoose.Schema({
  guildId: { type: String, required: true },
  caseNumber: { type: Number, required: true },
  type: { type: String, required: true, enum: ['warn', 'mute', 'kick', 'ban', 'unban', 'unmute', 'tempban', 'tempmute'] },
  targetId: { type: String, required: true },
  targetTag: String,
  moderatorId: { type: String, required: true },
  moderatorTag: String,
  reason: { type: String, default: 'No reason provided' },
  duration: Number,
  expiresAt: Date,
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});
ModActionSchema.index({ guildId: 1, caseNumber: 1 }, { unique: true });
ModActionSchema.index({ guildId: 1, targetId: 1 });
ModActionSchema.index({ expiresAt: 1 }, { sparse: true });

// ─── Guild Statistics ────────────────────────────────────────────────────────
const GuildStatsSchema = new mongoose.Schema({
  guildId: { type: String, required: true },
  date: { type: Date, required: true },
  memberCount: { type: Number, default: 0 },
  messagesCount: { type: Number, default: 0 },
  commandsUsed: { type: Number, default: 0 },
  newMembers: { type: Number, default: 0 },
  leftMembers: { type: Number, default: 0 },
  bansIssued: { type: Number, default: 0 },
});
GuildStatsSchema.index({ guildId: 1, date: -1 });

// ─── Reminder ───────────────────────────────────────────────────────────────
const ReminderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  guildId: String,
  channelId: String,
  message: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  created: { type: Date, default: Date.now },
});

// ─── Giveaway ────────────────────────────────────────────────────────────────
const GiveawaySchema = new mongoose.Schema({
  guildId: { type: String, required: true },
  channelId: { type: String, required: true },
  messageId: String,
  hostId: { type: String, required: true },
  prize: { type: String, required: true },
  winnerCount: { type: Number, default: 1 },
  entries: [String],
  winners: [String],
  endsAt: { type: Date, required: true },
  ended: { type: Boolean, default: false },
  requiredRole: String,
  minLevel: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

module.exports = {
  Guild: mongoose.model('Guild', GuildSchema),
  UserLevel: mongoose.model('UserLevel', UserLevelSchema),
  UserProfile: mongoose.model('UserProfile', UserProfileSchema),
  ModAction: mongoose.model('ModAction', ModActionSchema),
  GuildStats: mongoose.model('GuildStats', GuildStatsSchema),
  Reminder: mongoose.model('Reminder', ReminderSchema),
  Giveaway: mongoose.model('Giveaway', GiveawaySchema),
};
