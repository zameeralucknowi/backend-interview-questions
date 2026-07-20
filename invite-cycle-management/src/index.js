/**
 * Entry point for invite cycle management wiring.
 */
const {Invite} = require('./models');
const {InviteStore} = require('./inviteStore');
const {AuditLog } = require('./auditLog')
const {InviteService} = require('./inviteService'); 
const { BulkProcessor } = require('./bulkProcessor');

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
const bulkProcessor = new BulkProcessor(inviteService);

const invite1 = inviteService.createInvite('assess-1','zameer@gmail.com',200);
console.log(invite1)

const sendResult = inviteService.sendInvite(invite1.inviteId,300);

console.log(sendResult);

const resendResult = inviteService.resendInvite(invite1.inviteId,500,900);

console.log(resendResult)

const logs = auditLog.getAll()

console.log(logs)

const allInvites = inviteStore.all()

console.log(allInvites)
