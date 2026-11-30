const { randomUUID } = require('crypto');
const { RESERVATION_STATUS, RESERVATION_RESULT } = require('./constants');
const { Reservation } = require('./models');

class InventoryService {
    constructor(store, auditLog) {
        this._store = store;
        this._auditLog = auditLog;
    }

    createReservation(sku, quantity, expiresAt, now) {
        const inventoryItem = this._store.getItem(sku);
        if (!inventoryItem) {
            return { error: 'ITEM_NOT_FOUND' };
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            return { error: 'INVALID_QUANTITY' };
        }

        if (!Number.isFinite(expiresAt) || expiresAt <= now) {
            return { error: 'INVALID_EXPIRY' };
        }

        const availableStock = inventoryItem.available;
        if (availableStock < quantity) {
            return { error: 'INSUFFICIENT_STOCK' };
        }

        const reservation = new Reservation(
            randomUUID(),
            sku,
            quantity,
            RESERVATION_STATUS.PENDING,
            now,
            expiresAt
        );
        inventoryItem.reserved += quantity;
        this._store.saveItem(inventoryItem);
        this._store.saveReservation(reservation);
        return reservation;
    }

    confirmReservation(reservationId, now) {
        // TODO: Confirm a pending reservation or expire it at the time boundary.
        const reservation = this._store.getReservation(reservationId);
        if(!reservation)
            return RESERVATION_RESULT.NOT_FOUND;

        if(reservation.status === RESERVATION_STATUS.CONFIRMED)
            return RESERVATION_RESULT.ALREADY_CONFIRMED

        if(reservation.status === RESERVATION_STATUS.EXPIRED || 
            reservation.status === RESERVATION_STATUS.CANCELLED){
                return RESERVATION_RESULT.CANNOT_CONFIRM;
        }

        if(reservation.status === RESERVATION_STATUS.PENDING &&
            now >= reservation.expiresAt){
                reservation.status = RESERVATION_STATUS.EXPIRED;
                const sku = reservation.sku;
                const inventoryItem = this._store.getItem(sku);
                inventoryItem.reserved -= reservation.quantity;
                this._auditLog.logChange(reservationId,'pending','expired',now);
                return RESERVATION_RESULT.EXPIRED
        }
        else{
            reservation.status = RESERVATION_STATUS.CONFIRMED;
            const inventoryItem = this._store.getItem(reservation.sku);
            inventoryItem.onHand -= reservation.quantity;
            inventoryItem.reserved -= reservation.quantity;
            this._auditLog.logChange(reservationId,'pending','confirmed',now);
            return RESERVATION_RESULT.CONFIRMED
        }
    }

    cancelReservation(reservationId, now) {
        // TODO: Cancel a pending reservation or expire it at the time boundary.
        throw new Error('InventoryService.cancelReservation is not implemented');
    }
}

module.exports = {
    InventoryService
};
