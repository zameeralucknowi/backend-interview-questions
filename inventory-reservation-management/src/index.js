const { InventoryStore } = require('./inventoryStore');
const { AuditLog } = require('./auditLog');
const { InventoryService } = require('./inventoryService');
const { BulkProcessor } = require('./bulkProcessor');

function createInventoryManagement() {
    const store = new InventoryStore();
    const auditLog = new AuditLog();
    const inventoryService = new InventoryService(store, auditLog);
    const bulkProcessor = new BulkProcessor(inventoryService);

    return {
        store,
        auditLog,
        inventoryService,
        bulkProcessor
    };
}

module.exports = {
    createInventoryManagement
};
