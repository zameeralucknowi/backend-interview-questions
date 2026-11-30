const { InventoryItem } = require('./models');

class InventoryStore {
    constructor() {
        this._items = new Map();
        this._reservations = new Map();
    }

    addItem(sku, onHand) {
        const item = new InventoryItem(sku, onHand);
        this._items.set(sku, item);
        return item;
    }

    getItem(sku) {
        return this._items.get(sku) || null;
    }

    saveItem(item) {
        this._items.set(item.sku, item);
        return item;
    }

    allItems() {
        return Array.from(this._items.values());
    }

    saveReservation(reservation) {
        this._reservations.set(reservation.reservationId, reservation);
        return reservation;
    }

    getReservation(reservationId) {
        return this._reservations.get(reservationId) || null;
    }

    allReservations() {
        return Array.from(this._reservations.values());
    }
}

module.exports = {
    InventoryStore
};
