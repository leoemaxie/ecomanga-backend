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
    CreateProductDto: function() {
        return _createproductdto.CreateProductDto;
    },
    GetProductDto: function() {
        return _getproductdto.GetProductDto;
    },
    ListProductDto: function() {
        return _listproductdto.ListProductDto;
    },
    ProductQueryDto: function() {
        return _productquerydto.ProductQueryDto;
    },
    UpdateProductDto: function() {
        return _updateproductdto.UpdateProductDto;
    }
});
const _createproductdto = require("./create-product.dto");
const _updateproductdto = require("./update-product.dto");
const _productquerydto = require("./product-query.dto");
const _listproductdto = require("./list-product.dto");
const _getproductdto = require("./get-product.dto");

//# sourceMappingURL=index.js.map