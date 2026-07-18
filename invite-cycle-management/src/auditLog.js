/**
 * Audit log for tracking invite status changes.
 */
class AuditLog{
    constructor(){
        /**
         * @type {Array<{inviteId:string,newStatus:string,timestamp:Date}>}
         */
        this._changes=[]
    }

    /**
     * Add an audit entry for an invite.
     * @param {{inviteId:string,newStatus:string,timestamp:Date}} entry
     * @returns {boolean}
     */
    add(entry) {
        if (entry && typeof entry.inviteId=== 'string' && entry.inviteId.length > 0 &&
            typeof entry.newStatus === 'string' && entry.newStatus.length > 0 &&
            timestamp instanceof Date) {
                this._changes.push(entry);
                return true;
        }
        else
        return false;
    }

    /**
     * Get all audit entries.
     * @returns {Array<{inviteId:string,newStatus:string,timestamp:Date}>}
     */
    getAll(){
        return this._changes;
    }

    /**
     * Get audit entries filtered by invite ID.
     * @param {string} inviteId
     * @returns {Array<{inviteId:string,newStatus:string,timestamp:Date}>}
     */
    getAuditByInviteId(inviteId){
        return this._changes.filter((item)=>{
            return item.inviteId === inviteId;
        })
    }

    /**
     * Get audit entries filtered by status.
     * @param {string} status
     * @returns {Array<{inviteId:string,newStatus:string,timestamp:Date}>}
     */
    getAuditByStatus(status){
        return this._changes.filter((item)=>{
            return item.newStatus === status;
        })
    }
}

module.exports={
    AuditLog
}