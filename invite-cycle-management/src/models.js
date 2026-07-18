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

module.exports = {
    Invite
}