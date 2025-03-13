"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OrderService", {
    enumerable: true,
    get: function() {
        return OrderService;
    }
});
const _common = require("@nestjs/common");
const _postgresql = require("@mikro-orm/postgresql");
const _eventemitter = require("@nestjs/event-emitter");
const _services = require("../common/services");
const _entities = require("../entities");
const _events = require("../common/events");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for(var i = decorators.length - 1; i >= 0; i--)if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
}
let OrderService = class OrderService {
    async create(dto, user) {
        const cart = await this.em.findOneOrFail(_entities.Cart, {
            id: dto.cartId,
            user: user.id
        });
        const orderItem = new _entities.OrderItem({
            product: cart.products.getItems()[0],
            quantity: 1
        });
        const order = new _entities.Order({
            ...dto,
            user
        });
        await this.em.persistAndFlush(order);
        cart.products.removeAll();
        await this.em.flush();
        this.eventEmitter.emitAsync(_events.OrderCreatedEvent.name, new _events.OrderCreatedEvent(order));
        return order;
    }
    constructor(em, hs, eventEmitter){
        this.em = em;
        this.hs = hs;
        this.eventEmitter = eventEmitter;
    }
};
OrderService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _postgresql.EntityManager === "undefined" ? Object : _postgresql.EntityManager,
        typeof _services.HelperService === "undefined" ? Object : _services.HelperService,
        typeof _eventemitter.EventEmitter2 === "undefined" ? Object : _eventemitter.EventEmitter2
    ])
], OrderService);

//# sourceMappingURL=order.service.js.map