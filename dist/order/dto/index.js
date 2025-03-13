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
    CreateOrderDto: function() {
        return _createorderdto.CreateOrderDto;
    },
    GetOrderDto: function() {
        return _getorderdto.GetOrderDto;
    },
    ListOrderDto: function() {
        return _listorderdto.ListOrderDto;
    },
    OrderQueryDto: function() {
        return _orderquerydto.OrderQueryDto;
    },
    UpdateOrderDto: function() {
        return _updateorderdto.UpdateOrderDto;
    }
});
const _createorderdto = require("./create-order.dto");
const _updateorderdto = require("./update-order.dto");
const _getorderdto = require("./get-order.dto");
const _listorderdto = require("./list-order.dto");
const _orderquerydto = require("./order-query.dto");

//# sourceMappingURL=index.js.map