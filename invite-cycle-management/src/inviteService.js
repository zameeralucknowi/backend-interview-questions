/**
 * @typedef {import('./inviteStore').InviteStore} InviteStore
 * @typedef {import('./models').Invite} Invite
 * @typedef {import('./auditLog').AuditLog} AuditLog
 * @typedef {{inviteId:string, assesmentId:string, email:string, status:string, expiresAt:Date, sentAt:Date|null}} InvitePayload
 */

const {Invite} = require('./models')
const {INVITE_STATUS,INVITE_MESSAGES} = require('./constants')
const {randomUUID} = require('crypto')
/**
 * Service responsible for invite lifecycle operations.
 */
class InviteService{
    /**
     * @param {InviteStore} store
     * @param {AuditLog} audit
     */
    constructor(store,audit){
        this._store = store;
        this._audit = audit;
    }

    /**
     * Create a new invite record if the invite exists in the store.
     * @param {InvitePayload} payload
     * @returns {{ok:boolean,message:string,invite:Object|null}}
     */
    createInvite(assesmentId,email,expiresAt){
        const duplicate = this._store.all().find((item)=>{
            return item.assesmentId === assesmentId && item.email===email;
        })
        if(duplicate)
        return null;
        const newInvite = new Invite(
            randomUUID(),
            assesmentId,
            email,
            INVITE_STATUS.PENDING,
            expiresAt,
            null
        )
        this._store.save(newInvite);
        return newInvite;
    }

    sendInvite(inviteId,now){
        const invite = this._store.get(inviteId)
        if(!invite){
           return INVITE_MESSAGES.NOT_FOUND;
        }

        if(invite.status === INVITE_STATUS.SENT)
        return INVITE_MESSAGES.ALREADY_SENT;

        if(invite.status===INVITE_STATUS.EXPIRED)
        return INVITE_MESSAGES.ALREADY_EXPIRED;

        if(invite.expiresAt <= now){
            const oldStatus = invite.status;
            invite.status = INVITE_STATUS.EXPIRED;
            this._store.save(invite);
            this._audit.logChange(inviteId,oldStatus,INVITE_STATUS.EXPIRED,now);
            return INVITE_STATUS.EXPIRED;
        }

        const oldStatus = invite.status;
        invite.status = INVITE_STATUS.SENT;
        invite.sentAt=now;
        this._store.save(invite);
        this._audit.logChange(inviteId,oldStatus,INVITE_STATUS.SENT,now);
        return INVITE_STATUS.SENT;
    }

    resendInvite(inviteId,newExpiresAt,now){
        const invite = this._store.get(inviteId);
        if(!invite)
        return INVITE_MESSAGES.NOT_FOUND;

        if(invite.status !== INVITE_STATUS.EXPIRED)
        return 'CANNOT_RESEND';

        const oldStatus = invite.status;
        invite.status=INVITE_STATUS.PENDING;
        invite.expiresAt = newExpiresAt;
        invite.sentAt=null;
        this._store.save(invite);
        this._audit.logChange(inviteId,oldStatus,INVITE_STATUS.PENDING,now);
        return 'RESENT'; 
    }
}

module.exports={
    InviteService
}