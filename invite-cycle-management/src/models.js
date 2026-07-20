/**
 * Represents an invite in the invite lifecycle.
 */
class Invite{
    /**
     * @param {string} inviteId
     * @param {string} assesmentId
     * @param {string} email
     * @param {string} [status='pending']
     * @param {Date} expiresAt
     * @param {Date|null} [sentAt=null]
     */
    constructor(inviteId,assesmentId,email,status='pending',expiresAt,sentAt=null){
        this.inviteId = inviteId;
        this.assesmentId = assesmentId;
        this.email = email;
        this.status = status;
        this.expiresAt = expiresAt;
        this.sentAt = sentAt;
    }
}

class StatusChange{
    constructor(inviteId,oldStatus,newStatus,timestamp){
        this.inviteId=inviteId;
        this.oldStatus=oldStatus;
        this.newStatus = newStatus;
        this.timestamp=timestamp;
    }
}

class BulkSendResult{
    constructor(){
        this.duplicate=[];
        this.sent=[];
        this.expired=[];
    }
}

module.exports = {
    Invite,
    StatusChange,
    BulkSendResult
}