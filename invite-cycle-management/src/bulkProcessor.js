const { INVITE_STATUS } = require('./constants');
const {BulkSendResult} = require('./models')

class BulkProcessor{
    constructor(inviteService){
        this._inviteService = inviteService;
    }

    bulkSend(assesmentId,emails,expiresAt,now){
        const result = new BulkSendResult();
        for(const email of emails){
            const invite = this._inviteService.createInvite(assesmentId,email,expiresAt);
            if(!invite){
                result.duplicate.push(email);
                continue;
            }

            const sendResult = this._inviteService.sendInvite(invite.inviteId,now);
            if(sendResult.status===INVITE_STATUS.SENT){
                result.sent.push(email);
            }
            else if(sendResult.status === INVITE_STATUS.EXPIRED){
                result.expired.push(email);
            }

        }
        return result;
    }

    bulkResend(inviteIds,newExpiresAt,now){
        const result=[];
        for(const inviteId of inviteIds){
            const resendResult = this._inviteService.resendInvite(inviteId,newExpiresAt,now);
            result.push({
                inviteId,
                result : resendResult
            })
        }
        return result;
    }
}

module.exports={
    BulkProcessor
}