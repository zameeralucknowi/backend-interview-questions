/**
 * Constants used across invite handling and status validation.
 * @readonly
 */
const INVITE_STATUS = {
    PENDING : 'pending',
    SENT : 'sent',
    EXPIRED : 'expired'
}

/**
 * Messages returned by invite service operations.
 * @readonly
 */
const INVITE_MESSAGES = {
    ALREADY_EXISTS : 'already exists',
    ALREADY_SENT : 'already sent',
    ALREADY_EXPIRED : 'expired',
    NOT_FOUND : 'invite not found',
    INVALID :'invalid status',
    CREATED : 'invite created'
}



module.exports ={
    INVITE_STATUS,
    INVITE_MESSAGES
}

