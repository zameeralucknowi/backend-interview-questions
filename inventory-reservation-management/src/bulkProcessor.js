class BulkProcessor {
    constructor(inventoryService) {
        this._inventoryService = inventoryService;
    }

    bulkReserve(requests, now) {
        // TODO: Process each request in order and keep going after failures.
        throw new Error('BulkProcessor.bulkReserve is not implemented');
    }

    bulkConfirm(reservationIds, now) {
        // TODO: Process every ID in order and return each service result.
        throw new Error('BulkProcessor.bulkConfirm is not implemented');
    }
}

module.exports = {
    BulkProcessor
};
