const { RESERVATION_STATUS } = require('./constants');
const { StatusChange } = require('./models');

class AuditLog {
    constructor() {
        this._changes = [];
    }

    logChange(reservationId, oldStatus, newStatus, timestamp) {
        const change = new StatusChange(
            reservationId,
            oldStatus,
            newStatus,
            timestamp
        );
        this._changes.push(change);
        return change;
    }

    getAll() {
        return [...this._changes];
    }

    getStats(sku, store) {
        // TODO: Count current reservations for this SKU by status.
        throw new Error('AuditLog.getStats is not implemented');
    }
}

module.exports = {
    AuditLog
};
