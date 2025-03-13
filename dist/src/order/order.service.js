"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const postgresql_1 = require("@mikro-orm/postgresql");
const event_emitter_1 = require("@nestjs/event-emitter");
const services_1 = require("../common/services");
const entities_1 = require("../entities");
const events_1 = require("../common/events");
let OrderService = class OrderService {
    em;
    hs;
    eventEmitter;
    constructor(em, hs, eventEmitter) {
        this.em = em;
        this.hs = hs;
        this.eventEmitter = eventEmitter;
    }
    async create(dto, user) {
        const cart = await this.em.findOneOrFail(entities_1.Cart, {
            id: dto.cartId,
            user: user.id,
        });
        const orderItem = new entities_1.OrderItem({
            product: cart.products.getItems()[0],
            quantity: 1,
        });
        const order = new entities_1.Order({ ...dto, user });
        await this.em.persistAndFlush(order);
        cart.products.removeAll();
        await this.em.flush();
        this.eventEmitter.emitAsync(events_1.OrderCreatedEvent.name, new events_1.OrderCreatedEvent(order));
        return order;
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [postgresql_1.EntityManager,
        services_1.HelperService,
        event_emitter_1.EventEmitter2])
], OrderService);
//# sourceMappingURL=order.service.js.map