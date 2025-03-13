"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    OrderCompletedEvent: function() {
        return OrderCompletedEvent;
    },
    OrderCreatedEvent: function() {
        return OrderCreatedEvent;
    },
    OrderDeletedEvent: function() {
        return OrderDeletedEvent;
    }
});
let OrderCreatedEvent = class OrderCreatedEvent {
    constructor(order){
        this.order = order;
    }
};
let OrderDeletedEvent = class OrderDeletedEvent {
    constructor(order){
        this.order = order;
    }
};
let OrderCompletedEvent = class OrderCompletedEvent {
    constructor(order){
        this.order = order;
    }
};

//# sourceMappingURL=order.event.js.map