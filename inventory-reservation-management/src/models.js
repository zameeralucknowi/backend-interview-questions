class InventoryItem {
    constructor(sku, onHand, reserved = 0) {
        this.sku = sku;
        this.onHand = onHand;
        this.reserved = reserved;
    }

    get available() {
        return this.onHand - this.reserved;
    }
}

class Reservation {
    constructor(reservationId, sku, quantity, status, createdAt, expiresAt) {
        this.reservationId = reservationId;
        this.sku = sku;
        this.quantity = quantity;
        this.status = status;
        this.createdAt = createdAt;
        this.expiresAt = expiresAt;
    }
}

class StatusChange {
    constructor(reservationId, oldStatus, newStatus, timestamp) {
        this.reservationId = reservationId;
        this.oldStatus = oldStatus;
        this.newStatus = newStatus;
        this.timestamp = timestamp;
    }
}

module.exports = {
    InventoryItem,
    Reservation,
    StatusChange
};
