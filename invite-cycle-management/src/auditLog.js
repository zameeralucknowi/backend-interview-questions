/**
 * Audit log for tracking invite status changes.
 */
const {StatusChange} = require('./models')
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
    logChange(inviteId,oldStatus,newStatus,timestamp) {
        const change = new StatusChange(inviteId,oldStatus,newStatus,timestamp);
        this._changes.push(change);
        return change;
    }

    /**
     * Get all audit entries.
     * @returns {Array<{inviteId:string,newStatus:string,timestamp:Date}>}
     */
    getAll(){
        return [...this._changes];
    }

    getStats(assesmentId,store){
        const allInvites = store.all().filter((item)=>item.assesmentId===assesmentId);
        return allInvites.reduce((acc,invite)=>{
            if(acc[invite.status]){
                acc[invite.status] = acc[invite.status]+1;
            }
            else{
                acc[invite.status] = 1;
            }
            return acc;
        },{})
    }
}

module.exports={
    AuditLog
}