/**
 * @typedef {import('./inviteStore').InviteStore} InviteStore
 * @typedef {import('./models').Invite} Invite
 * @typedef {import('./auditLog').AuditLog} AuditLog
 * @typedef {{inviteId:string, assesmentId:string, email:string, status:string, expiresAt:Date, sentAt:Date|null}} InvitePayload
 */

const {Invite} = require('./models')
const {INVITE_STATUS,INVITE_MESSAGES} = require('./constants')

/**
 * Service responsible for invite lifecycle operations.
 */
class InviteService{
    /**
     * @param {InviteStore} store
     * @param {AuditLog} audit
     */
    constructor(store,audit){
        this.store = store;
        this.audit = audit;
    }

    /**
     * Create a new invite record if the invite exists in the store.
     * @param {InvitePayload} payload
     * @returns {{ok:boolean,message:string,invite:Object|null}}
     */
    createInvite(payload){
        const inviteId = payload.inviteId
        const invite = this.store.get(inviteId);
        if(!invite){
            return {ok:false,message: INVITE_MESSAGES.NOT_FOUND,invite:null }
        }
        const assesmentId = `${inviteId}+${payload.email}`;
        const newInvite = new Invite(
            inviteId,
            assesmentId,
            payload.email,
            payload.status,
            new Date(Date.now()+ (6*60*60*1000)),
            new Date()
        )
        this.store.save(newInvite);
        return {ok:true,message:INVITE_MESSAGES.CREATED,invite : newInvite}
    }

    sendInvite(inviteId){
        const invite = this.store.get(inviteId)
        if(!invite){
           return {ok:false,message: INVITE_MESSAGES.NOT_FOUND,invite:null } 
        }

        if(invite.status === INVITE_STATUS.SENT)
        return {ok : false,message:INVITE_MESSAGES.ALREADY_SENT,invite : invite};
        
        if(invite.expiresAt <= new Date()){
            invite.status = INVITE_STATUS.EXPIRED;
            this.store.save(invite)
            this.audit.add({
                inviteId,
                newStatus : invite.status,
                timestamp : new Date()
            })
            return {ok : false,message:INVITE_MESSAGES.ALREADY_EXPIRED,invite : invite};
        }

        if(invite.status === INVITE_STATUS.PENDING){
            invite.status = INVITE_STATUS.SENT;
            this.store.save(invite)
            this.audit.add({
                inviteId,
                newStatus : invite.status,
                timestamp:new Date()
            })
            return {ok : true,message:INVITE_MESSAGES.ALREADY_SENT,invite : invite};
        }
        return {ok : false,message:INVITE_MESSAGES.INVALID,invite : invite};
    }
}

module.exports={
    InviteService
}