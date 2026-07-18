/**
 * In-memory store for invite objects.
 */
class InviteStore{
    constructor(){
        /**
         * @type {Record<string, Object>}
         */
        this._store={};
    }

    /**
     * Save or update an invite object.
     * @param {Object} invite
     * @returns {Object}
     */
    save(invite){
        this._store[invite?.inviteId] = invite;
        return invite;
    }

    /**
     * Retrieve an invite by ID.
     * @param {string} inviteId
     * @returns {Object|null}
     */
    get(inviteId){
        return this._store[inviteId] || null;
    }

    /**
     * Return all stored invites.
     * @returns {Array<Object>}
     */
    all(){
        const invites = Object.values(this._store);
        return invites;
    }

    /**
     * Return invites filtered by status.
     * @param {string} status
     * @returns {Array<Object>}
     */
    getByStatus(status){
        return Object.values(this._store).filter((item)=>{
           return item.status === status;
        })
    }
}

module.exports={
    InviteStore
}