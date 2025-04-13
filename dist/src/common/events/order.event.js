"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderCompletedEvent = exports.OrderDeletedEvent = exports.OrderCreatedEvent = void 0;
class OrderCreatedEvent {
    order;
    constructor(order) {
        this.order = order;
    }
}
exports.OrderCreatedEvent = OrderCreatedEvent;
class OrderDeletedEvent {
    order;
    constructor(order) {
        this.order = order;
    }
}
exports.OrderDeletedEvent = OrderDeletedEvent;
class OrderCompletedEvent {
    order;
    constructor(order) {
        this.order = order;
    }
}
exports.OrderCompletedEvent = OrderCompletedEvent;
//# sourceMappingURL=order.event.js.map