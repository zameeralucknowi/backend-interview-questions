/**
 * Entry point for invite cycle management wiring.
 */
const {Invite} = require('./models');
const {InviteStore} = require('./inviteStore');
const {AuditLog } = require('./auditLog')
const {InviteService} = require('./inviteService') 

/**
 * @type {InviteStore}
 */
const inviteStore = new InviteStore();

/**
 * @type {AuditLog}
 */
const auditLog = new AuditLog();

/**
 * @type {InviteService}
 */
const inviteService = new InviteService(inviteStore,auditLog);