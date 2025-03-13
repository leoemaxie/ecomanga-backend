/* eslint-disable */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return _default;
    }
});
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) {
        return obj;
    }
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") {
        return {
            default: obj
        };
    }
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) {
        return cache.get(obj);
    }
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) {
                Object.defineProperty(newObj, key, desc);
            } else {
                newObj[key] = obj[key];
            }
        }
    }
    newObj.default = obj;
    if (cache) {
        cache.set(obj, newObj);
    }
    return newObj;
}
const _default = async ()=>{
    const t = {
        ["./common/dto/pagination.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/dto/pagination.dto"))),
        ["./common/constants/index"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/constants/index"))),
        ["./entities/billing-address.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/billing-address.entity"))),
        ["./entities/user.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/user.entity"))),
        ["./entities/address.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/address.entity"))),
        ["./entities/community.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/community.entity"))),
        ["./entities/payment-method.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/payment-method.entity"))),
        ["./entities/shipping-address.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/shipping-address.entity"))),
        ["./entities/order.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/order.entity"))),
        ["./entities/product.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/product.entity"))),
        ["./entities/badge.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/badge.entity"))),
        ["./entities/login-device.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/login-device.entity"))),
        ["./common/constants/filter"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/constants/filter"))),
        ["./entities/activity.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/activity.entity"))),
        ["./auth/dto/login.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./auth/dto/login.dto"))),
        ["./user/dto/get-user.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./user/dto/get-user.dto"))),
        ["./auth/dto/refresh.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./auth/dto/refresh.dto"))),
        ["./auth/dto/password.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./auth/dto/password.dto"))),
        ["./entities/payment.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/payment.entity"))),
        ["./post/dto/post/get-post.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/post/get-post.dto"))),
        ["./post/dto/post/list-post.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/post/list-post.dto"))),
        ["./post/dto/comment/get-comment.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/comment/get-comment.dto"))),
        ["./post/dto/comment/list-comment.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/comment/list-comment.dto"))),
        ["./post/dto/reaction/get-reaction.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/reaction/get-reaction.dto"))),
        ["./entities/reaction.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/reaction.entity"))),
        ["./entities/cart.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/cart.entity"))),
        ["./entities/challenge.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/challenge.entity"))),
        ["./common/dto/file-upload.dto"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/dto/file-upload.dto"))),
        ["./entities/follower.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/follower.entity"))),
        ["./entities/user-badge.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/user-badge.entity"))),
        ["./entities/community-user.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/community-user.entity"))),
        ["./entities/user-challenge.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/user-challenge.entity"))),
        ["./entities/social-account.entity"]: await Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/social-account.entity")))
    };
    return {
        "@nestjs/swagger": {
            "models": [
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/dto/error.dto.ts"))),
                    {
                        "BadRequest": {
                            statusCode: {
                                required: true,
                                type: ()=>Number,
                                description: "The status code of the error",
                                default: 400
                            },
                            message: {
                                required: true,
                                type: ()=>Object,
                                description: "The error message. Returns an array of strings if the error is a validation error."
                            },
                            error: {
                                required: true,
                                type: ()=>String,
                                description: "The error name"
                            }
                        },
                        "Unauthorized": {
                            message: {
                                required: true,
                                type: ()=>String,
                                default: "Unauthorized"
                            },
                            statusCode: {
                                required: true,
                                type: ()=>Number,
                                default: 401
                            }
                        },
                        "Forbidden": {
                            message: {
                                required: true,
                                type: ()=>String,
                                default: "Forbidden"
                            },
                            statusCode: {
                                required: true,
                                type: ()=>Number,
                                default: 403
                            }
                        },
                        "NotFound": {
                            message: {
                                required: true,
                                type: ()=>String,
                                default: "Not Found"
                            },
                            statusCode: {
                                required: true,
                                type: ()=>Number,
                                default: 404
                            }
                        },
                        "InternalServerError": {
                            message: {
                                required: true,
                                type: ()=>String,
                                default: "Internal Server Error"
                            },
                            statusCode: {
                                required: true,
                                type: ()=>Number,
                                default: 500
                            }
                        },
                        "Conflict": {
                            message: {
                                required: true,
                                type: ()=>String,
                                default: "Conflict"
                            },
                            statusCode: {
                                required: true,
                                type: ()=>Number,
                                default: 400
                            },
                            error: {
                                required: true,
                                type: ()=>String,
                                description: "The error name"
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/dto/pagination.dto"))),
                    {
                        "PaginationQueryDto": {
                            page: {
                                required: false,
                                type: ()=>Number,
                                minimum: 1
                            },
                            offset: {
                                required: false,
                                type: ()=>Number,
                                minimum: 1
                            },
                            limit: {
                                required: false,
                                type: ()=>Number,
                                maximum: 100,
                                minimum: 1
                            }
                        },
                        "Pagination": {
                            page: {
                                required: true,
                                type: ()=>Number,
                                description: "The current page number"
                            },
                            limit: {
                                required: true,
                                type: ()=>Number,
                                description: "Number of items per page"
                            },
                            total: {
                                required: true,
                                type: ()=>Number,
                                description: "Total number of items"
                            },
                            totalPages: {
                                required: true,
                                type: ()=>Number,
                                description: "Total number of pages"
                            },
                            hasPrevPage: {
                                required: true,
                                type: ()=>Boolean,
                                description: "True if there is a previous page"
                            },
                            hasNextPage: {
                                required: true,
                                type: ()=>Boolean,
                                description: "True if there is a next page"
                            },
                            links: {
                                required: true,
                                type: ()=>({
                                        self: {
                                            required: true,
                                            type: ()=>String
                                        },
                                        first: {
                                            required: true,
                                            type: ()=>String
                                        },
                                        prev: {
                                            required: true,
                                            type: ()=>String
                                        },
                                        next: {
                                            required: true,
                                            type: ()=>String
                                        },
                                        last: {
                                            required: true,
                                            type: ()=>String
                                        }
                                    }),
                                description: "Links to navigate to the first, last, previous and next pages"
                            }
                        },
                        "PaginatedResponseDto": {
                            data: {
                                required: true
                            },
                            pagination: {
                                required: true,
                                type: ()=>t["./common/dto/pagination.dto"].Pagination
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/dto/success-response.dto"))),
                    {
                        "MappedData": {
                            data: {
                                required: true
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/dto/file-upload.dto"))),
                    {
                        "FileUploadDto": {
                            file: {
                                required: true,
                                type: ()=>Object
                            }
                        },
                        "FileUploadResponseDto": {
                            data: {
                                required: true,
                                type: ()=>({
                                        url: {
                                            required: true,
                                            type: ()=>String
                                        }
                                    }),
                                description: "The URL of the uploaded file"
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/dto/base-query.dto"))),
                    {
                        "BaseQueryDto": {
                            sort: {
                                required: false,
                                type: ()=>String,
                                pattern: "/^[a-zA-Z]+[a-zA-Z0-9_]*:(asc|desc)$/"
                            },
                            group: {
                                required: false,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./common/dto/search-query.dto"))),
                    {
                        "SearchQueryDto": {
                            search: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/base.entity"))),
                    {
                        "Base": {
                            id: {
                                required: false,
                                type: ()=>Object
                            },
                            createdAt: {
                                required: false,
                                type: ()=>Date,
                                default: new Date()
                            },
                            updatedAt: {
                                required: false,
                                type: ()=>Date,
                                default: new Date()
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/user.entity"))),
                    {
                        "User": {
                            userId: {
                                required: false,
                                type: ()=>String
                            },
                            email: {
                                required: true,
                                type: ()=>String
                            },
                            username: {
                                required: true,
                                type: ()=>String
                            },
                            firstName: {
                                required: false,
                                type: ()=>String
                            },
                            lastName: {
                                required: false,
                                type: ()=>String
                            },
                            phoneNo: {
                                required: false,
                                type: ()=>String
                            },
                            picture: {
                                required: false,
                                type: ()=>String
                            },
                            role: {
                                required: false,
                                enum: t["./common/constants/index"].Role
                            },
                            balance: {
                                required: false,
                                type: ()=>Number,
                                default: 0
                            },
                            gender: {
                                required: false,
                                enum: t["./common/constants/index"].Gender
                            },
                            dob: {
                                required: false,
                                type: ()=>Date
                            },
                            isBlockedUntil: {
                                required: false,
                                type: ()=>Date
                            },
                            isVerified: {
                                required: false,
                                type: ()=>Boolean,
                                default: false
                            },
                            emailVerifiedAt: {
                                required: false,
                                type: ()=>Date
                            },
                            phoneNoVerifiedAt: {
                                required: false,
                                type: ()=>Date
                            },
                            joinedAt: {
                                required: true,
                                type: ()=>Object,
                                default: new Date()
                            },
                            updatedAt: {
                                required: true,
                                type: ()=>Object,
                                default: new Date()
                            },
                            billingAddress: {
                                required: false,
                                type: ()=>t["./entities/billing-address.entity"].BillingAddress
                            },
                            shippingAddresses: {
                                required: true,
                                type: ()=>Object
                            },
                            badges: {
                                required: true,
                                type: ()=>Object
                            },
                            communities: {
                                required: true,
                                type: ()=>Object
                            },
                            followers: {
                                required: true,
                                type: ()=>Object
                            },
                            following: {
                                required: true,
                                type: ()=>Object
                            },
                            socialAccounts: {
                                required: true,
                                type: ()=>Object
                            },
                            challenges: {
                                required: true,
                                type: ()=>Object
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/activity.entity"))),
                    {
                        "Activity": {
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            priority: {
                                required: false,
                                enum: t["./common/constants/index"].Priority
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/address.entity"))),
                    {
                        "Address": {
                            street: {
                                required: true,
                                type: ()=>String
                            },
                            city: {
                                required: true,
                                type: ()=>String
                            },
                            state: {
                                required: true,
                                type: ()=>String
                            },
                            zip: {
                                required: true,
                                type: ()=>String
                            },
                            country: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/badge.entity"))),
                    {
                        "Badge": {
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            icon: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            issuer: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/billing-address.entity"))),
                    {
                        "BillingAddress": {
                            address: {
                                required: true,
                                type: ()=>t["./entities/address.entity"].Address
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/product.entity"))),
                    {
                        "Product": {
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            price: {
                                required: true,
                                type: ()=>Number
                            },
                            image: {
                                required: true,
                                type: ()=>String
                            },
                            category: {
                                required: true,
                                type: ()=>String
                            },
                            stock: {
                                required: true,
                                type: ()=>Number
                            },
                            rating: {
                                required: false,
                                type: ()=>Number
                            },
                            seller: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            },
                            carts: {
                                required: true,
                                type: ()=>Object
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/cart.entity"))),
                    {
                        "Cart": {
                            quantity: {
                                required: true,
                                type: ()=>Number
                            },
                            totalPrice: {
                                required: false,
                                type: ()=>Number
                            },
                            status: {
                                required: true,
                                enum: t["./common/constants/index"].CartStatus
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            },
                            products: {
                                required: true,
                                type: ()=>Object
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/reaction.entity"))),
                    {
                        "Reaction": {
                            userId: {
                                required: true,
                                type: ()=>Number
                            },
                            targetId: {
                                required: true,
                                type: ()=>Object
                            },
                            type: {
                                required: true,
                                enum: t["./common/constants/index"].ReactionType
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/comment.entity"))),
                    {
                        "Comment": {
                            id: {
                                required: false,
                                type: ()=>BigInt
                            },
                            targetId: {
                                required: true,
                                type: ()=>Object
                            },
                            parentId: {
                                required: false,
                                type: ()=>Object
                            },
                            content: {
                                required: true,
                                type: ()=>String
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/challenge.entity"))),
                    {
                        "Challenge": {
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            images: {
                                required: false,
                                type: ()=>String
                            },
                            points: {
                                required: true,
                                type: ()=>Number
                            },
                            creator: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/community.entity"))),
                    {
                        "Community": {
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            image: {
                                required: true,
                                type: ()=>String
                            },
                            type: {
                                required: true,
                                enum: t["./common/constants/index"].CommunityType
                            },
                            rating: {
                                required: false,
                                type: ()=>Number
                            },
                            creator: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            },
                            members: {
                                required: true,
                                type: ()=>Object
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/community-user.entity"))),
                    {
                        "CommunityUser": {
                            role: {
                                required: false,
                                enum: t["./common/constants/index"].CommunityRole
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            },
                            community: {
                                required: true,
                                type: ()=>t["./entities/community.entity"].Community
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/login-device.entity"))),
                    {
                        "LoginDevice": {
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            type: {
                                required: true,
                                enum: t["./common/constants/index"].DeviceType
                            },
                            loginIp: {
                                required: true,
                                type: ()=>String
                            },
                            loginTime: {
                                required: true,
                                type: ()=>Date
                            },
                            loginLocation: {
                                required: true,
                                type: ()=>String
                            },
                            lastLogin: {
                                required: true,
                                type: ()=>Date
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/follower.entity"))),
                    {
                        "Follower": {
                            follower: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            },
                            following: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/notification.entity"))),
                    {
                        "Notification": {
                            title: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            type: {
                                required: true,
                                enum: t["./common/constants/index"].NotificationType
                            },
                            priority: {
                                required: false,
                                enum: t["./common/constants/index"].Priority
                            },
                            status: {
                                required: false,
                                enum: t["./common/constants/index"].NotificationStatus
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/order.entity"))),
                    {
                        "Order": {
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            },
                            totalPrice: {
                                required: true,
                                type: ()=>Number
                            },
                            status: {
                                required: false,
                                enum: t["./common/constants/index"].OrderStatus
                            },
                            paymentMethod: {
                                required: true,
                                type: ()=>t["./entities/payment-method.entity"].PaymentMethod
                            },
                            items: {
                                required: true,
                                type: ()=>Object
                            },
                            shippingAddress: {
                                required: true,
                                type: ()=>t["./entities/shipping-address.entity"].ShippingAddress
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/order-item.entity"))),
                    {
                        "OrderItem": {
                            order: {
                                required: true,
                                type: ()=>t["./entities/order.entity"].Order
                            },
                            product: {
                                required: true,
                                type: ()=>t["./entities/product.entity"].Product
                            },
                            quantity: {
                                required: true,
                                type: ()=>Number
                            },
                            price: {
                                required: true,
                                type: ()=>Number
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/payment.entity"))),
                    {
                        "Payment": {
                            amount: {
                                required: true,
                                type: ()=>Number
                            },
                            currency: {
                                required: true,
                                type: ()=>String
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            },
                            paymentMethod: {
                                required: true,
                                type: ()=>t["./entities/payment-method.entity"].PaymentMethod
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/payment-method.entity"))),
                    {
                        "PaymentMethod": {
                            cardNumber: {
                                required: true,
                                type: ()=>String
                            },
                            expirationDate: {
                                required: true,
                                type: ()=>String
                            },
                            cvv: {
                                required: true,
                                type: ()=>String
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/post.entity"))),
                    {
                        "Post": {
                            slug: {
                                required: false,
                                type: ()=>String
                            },
                            title: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: false,
                                type: ()=>String
                            },
                            content: {
                                required: true,
                                type: ()=>String
                            },
                            image: {
                                required: false,
                                type: ()=>String
                            },
                            author: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/reply.entity"))),
                    {
                        "Reply": {
                            content: {
                                required: true,
                                type: ()=>String
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/shipping-address.entity"))),
                    {
                        "ShippingAddress": {
                            address: {
                                required: true,
                                type: ()=>t["./entities/address.entity"].Address
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            },
                            orders: {
                                required: true,
                                type: ()=>Object
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/social-account.entity"))),
                    {
                        "SocialAccount": {
                            providerId: {
                                required: true,
                                type: ()=>String
                            },
                            provider: {
                                required: true,
                                type: ()=>String
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/token.entity"))),
                    {
                        "Token": {
                            otp: {
                                required: false,
                                type: ()=>String
                            },
                            type: {
                                required: true,
                                enum: t["./common/constants/index"].TokenType
                            },
                            count: {
                                required: false,
                                type: ()=>Number,
                                default: 1
                            },
                            numericOtp: {
                                required: false,
                                type: ()=>String
                            },
                            expiresAt: {
                                required: false,
                                type: ()=>Date
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/user-badge.entity"))),
                    {
                        "UserBadge": {
                            badge: {
                                required: true,
                                type: ()=>t["./entities/badge.entity"].Badge
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            },
                            visible: {
                                required: false,
                                type: ()=>Boolean,
                                default: true
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/user-challenge.entity"))),
                    {
                        "UserChallenge": {
                            challengeId: {
                                required: true,
                                type: ()=>String
                            },
                            completed: {
                                required: true,
                                type: ()=>Boolean
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./entities/user-login.entity"))),
                    {
                        "UserLogin": {
                            lastLogin: {
                                required: false,
                                type: ()=>Date
                            },
                            lastLoginIp: {
                                required: false,
                                type: ()=>String
                            },
                            lastLoginLocation: {
                                required: false,
                                type: ()=>String
                            },
                            sessions: {
                                required: true,
                                type: ()=>t["./entities/login-device.entity"].LoginDevice
                            },
                            user: {
                                required: true,
                                type: ()=>t["./entities/user.entity"].User
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./activity/dto/activity-query.dto"))),
                    {
                        "GetActivityQueryDto": {
                            name: {
                                required: false,
                                type: ()=>String
                            },
                            priority: {
                                required: false,
                                enum: t["./common/constants/index"].Priority
                            },
                            date: {
                                required: false,
                                type: ()=>Date
                            },
                            period: {
                                required: false,
                                enum: t["./common/constants/filter"].TimePeriod
                            }
                        },
                        "DeleteActivityQueryDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./activity/dto/get-activity.dto"))),
                    {
                        "GetActivityDto": {
                            id: {
                                required: true,
                                type: ()=>Number
                            },
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            priority: {
                                required: true,
                                enum: t["./common/constants/index"].Priority
                            },
                            createdAt: {
                                required: true,
                                type: ()=>Date
                            },
                            updatedAt: {
                                required: true,
                                type: ()=>Date
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./activity/dto/list-activity.dto"))),
                    {
                        "ListActivityDto": {
                            id: {
                                required: true,
                                type: ()=>String
                            },
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            priority: {
                                required: true,
                                enum: t["./common/constants/index"].Priority
                            },
                            createdAt: {
                                required: true,
                                type: ()=>Date
                            },
                            updatedAt: {
                                required: true,
                                type: ()=>Date
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./product/dto/create-product.dto"))),
                    {
                        "CreateProductDto": {
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            price: {
                                required: true,
                                type: ()=>Number,
                                minimum: 0
                            },
                            image: {
                                required: true,
                                type: ()=>String
                            },
                            category: {
                                required: true,
                                type: ()=>String
                            },
                            stock: {
                                required: true,
                                type: ()=>Number,
                                minimum: 0
                            },
                            rating: {
                                required: false,
                                type: ()=>Number,
                                minimum: 0
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./product/dto/update-product.dto"))),
                    {
                        "UpdateProductDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./product/dto/product-query.dto"))),
                    {
                        "ProductQueryDto": {
                            name: {
                                required: false,
                                type: ()=>String
                            },
                            description: {
                                required: false,
                                type: ()=>String
                            },
                            price: {
                                required: false,
                                type: ()=>Number,
                                minimum: 1
                            },
                            quantity: {
                                required: false,
                                type: ()=>Number,
                                minimum: 1
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./product/dto/list-product.dto"))),
                    {
                        "ListProductDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./product/dto/get-product.dto"))),
                    {
                        "GetProductDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./user/dto/create-user.dto"))),
                    {
                        "CreateUserDto": {
                            firstName: {
                                required: true,
                                type: ()=>String
                            },
                            lastName: {
                                required: true,
                                type: ()=>String
                            },
                            username: {
                                required: true,
                                type: ()=>String
                            },
                            email: {
                                required: true,
                                type: ()=>String,
                                format: "email"
                            },
                            password: {
                                required: true,
                                type: ()=>String
                            },
                            phoneNo: {
                                required: true,
                                type: ()=>String,
                                format: "mobile-phone"
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./user/dto/get-user.dto"))),
                    {
                        "GetUserDto": {
                            username: {
                                required: true,
                                type: ()=>String
                            },
                            firstName: {
                                required: true,
                                type: ()=>String
                            },
                            lastName: {
                                required: true,
                                type: ()=>String
                            },
                            picture: {
                                required: true,
                                type: ()=>String
                            },
                            role: {
                                required: true,
                                enum: t["./common/constants/index"].Role
                            },
                            gender: {
                                required: true,
                                enum: t["./common/constants/index"].Gender
                            },
                            joinedAt: {
                                required: true,
                                type: ()=>Date
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./user/dto/update-user.dto"))),
                    {
                        "UpdateUserDto": {
                            dob: {
                                required: true,
                                type: ()=>Date
                            },
                            gender: {
                                required: true,
                                enum: t["./common/constants/index"].Gender
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./user/dto/list-user.dto"))),
                    {
                        "ListUserDto": {
                            username: {
                                required: true,
                                type: ()=>String
                            },
                            firstName: {
                                required: true,
                                type: ()=>String
                            },
                            lastName: {
                                required: true,
                                type: ()=>String
                            },
                            role: {
                                required: true,
                                enum: t["./common/constants/index"].Role
                            },
                            gender: {
                                required: true,
                                enum: t["./common/constants/index"].Gender
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./user/dto/user-query.dto"))),
                    {
                        "UserQueryDto": {
                            role: {
                                required: false,
                                enum: t["./common/constants/index"].Role
                            },
                            isVerified: {
                                required: false,
                                type: ()=>Boolean
                            },
                            gender: {
                                required: false,
                                enum: t["./common/constants/index"].Gender
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./auth/dto/login.dto"))),
                    {
                        "LoginDto": {
                            email: {
                                required: true,
                                type: ()=>String,
                                format: "email"
                            },
                            password: {
                                required: true,
                                type: ()=>String
                            },
                            deviceId: {
                                required: false,
                                type: ()=>Number,
                                description: "The device ID to be used to identify the device.\nThis is optional.\nIf not provided, the device ID will be generated."
                            }
                        },
                        "LoginResponseDto": {
                            userId: {
                                required: true,
                                type: ()=>String,
                                description: "The user ID."
                            },
                            accessToken: {
                                required: true,
                                type: ()=>String,
                                description: "The access token to be used in the Authorization header for protected routes.\nExpires in 60 minutes."
                            },
                            refreshToken: {
                                required: true,
                                type: ()=>String,
                                description: "The refresh token to be used to get a new access token.\nExpires in 7 days."
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./auth/dto/refresh.dto"))),
                    {
                        "RefreshDto": {
                            refreshToken: {
                                required: true,
                                type: ()=>String,
                                description: "The refresh token to be used to get a new access token."
                            }
                        },
                        "RefreshResponseDto": {
                            accessToken: {
                                required: true,
                                type: ()=>String,
                                description: "The new access token to be used in the Authorization header for protected routes.\nExpires in 60 minutes."
                            },
                            expiresIn: {
                                required: true,
                                type: ()=>Number,
                                description: "The expiration time of the access token in seconds.\nThis is should be used by the client to determine when to refresh the token."
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./auth/dto/logout.dto"))),
                    {
                        "LogoutDto": {
                            id: {
                                required: true,
                                type: ()=>String
                            },
                            token: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./auth/dto/password.dto"))),
                    {
                        "ResetPasswordDto": {
                            otp: {
                                required: true,
                                type: ()=>String,
                                pattern: "/^[0-9]{6}$/"
                            }
                        },
                        "ForgotPasswordDto": {},
                        "ForgotPasswordResponseDto": {
                            message: {
                                required: true,
                                type: ()=>String
                            },
                            passwordResetCount: {
                                required: true,
                                type: ()=>Number
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./auth/dto/verify-email.dto"))),
                    {
                        "VerifyEmailDto": {},
                        "ResendEmailDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./profile/dto/get-profile.dto"))),
                    {
                        "GetProfileDto": {
                            userId: {
                                required: true,
                                type: ()=>Number
                            },
                            email: {
                                required: true,
                                type: ()=>String
                            },
                            phoneNo: {
                                required: true,
                                type: ()=>String
                            },
                            balance: {
                                required: true,
                                type: ()=>Number
                            },
                            isVerified: {
                                required: true,
                                type: ()=>Boolean
                            },
                            billingAddress: {
                                required: true,
                                type: ()=>t["./entities/billing-address.entity"].BillingAddress
                            },
                            badgeCount: {
                                required: true,
                                type: ()=>Number
                            },
                            emailVerifiedAt: {
                                required: true,
                                type: ()=>Date
                            },
                            phoneNoVerifiedAt: {
                                required: true,
                                type: ()=>Date
                            },
                            challengeCount: {
                                required: true,
                                type: ()=>Number
                            },
                            followingCount: {
                                required: true,
                                type: ()=>Number
                            },
                            followerCount: {
                                required: true,
                                type: ()=>Number
                            },
                            updatedAt: {
                                required: true,
                                type: ()=>Date
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./payment/dto/methods/add-payment-method.dto"))),
                    {
                        "AddPaymentMethodDto": {
                            cardNumber: {
                                required: true,
                                type: ()=>String,
                                format: "credit-card"
                            },
                            cardHolder: {
                                required: true,
                                type: ()=>String
                            },
                            expirationDate: {
                                required: true,
                                type: ()=>String
                            },
                            cvv: {
                                required: true,
                                type: ()=>String,
                                minimum: 1,
                                minLength: 3,
                                maxLength: 3
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./payment/dto/methods/get-payment-method.dto"))),
                    {
                        "GetPaymentMethodDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./payment/dto/methods/update-payment-method.dto"))),
                    {
                        "UpdatePaymentMethodDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./payment/dto/payments/create-payment.dto"))),
                    {
                        "CreatePaymentDto": {
                            amount: {
                                required: true,
                                type: ()=>Number,
                                minimum: 1
                            },
                            paymentMethodId: {
                                required: true,
                                type: ()=>Number,
                                minimum: 1
                            },
                            currency: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./order/dto/create-order.dto"))),
                    {
                        "CreateOrderDto": {
                            cartId: {
                                required: true,
                                type: ()=>Number,
                                minimum: 1
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./order/dto/update-order.dto"))),
                    {
                        "UpdateOrderDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./order/dto/get-order.dto"))),
                    {
                        "GetOrderDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./order/dto/list-order.dto"))),
                    {
                        "ListOrderDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./order/dto/order-query.dto"))),
                    {
                        "OrderQueryDto": {
                            date: {
                                required: true,
                                type: ()=>Date
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/post/list-post.dto"))),
                    {
                        "ListPostDto": {
                            id: {
                                required: true,
                                type: ()=>Object
                            },
                            title: {
                                required: true,
                                type: ()=>String
                            },
                            slug: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            },
                            image: {
                                required: true,
                                type: ()=>String
                            },
                            author: {
                                required: true,
                                type: ()=>String
                            },
                            createdAt: {
                                required: true,
                                type: ()=>Date
                            },
                            updatedAt: {
                                required: true,
                                type: ()=>Date
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/post/get-post.dto"))),
                    {
                        "GetPostDto": {
                            content: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/post/create-post.dto"))),
                    {
                        "CreatePostDto": {
                            title: {
                                required: true,
                                type: ()=>String,
                                description: "The title of the post"
                            },
                            content: {
                                required: true,
                                type: ()=>String,
                                description: "The content of the post"
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/post/update-post.dto"))),
                    {
                        "UpdatePostDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/post/post-query.dto"))),
                    {
                        "PostQueryDto": {
                            author: {
                                required: true,
                                type: ()=>String
                            },
                            date: {
                                required: true,
                                type: ()=>Date
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/comment/list-comment.dto"))),
                    {
                        "ListCommentDto": {
                            targetId: {
                                required: true,
                                type: ()=>String
                            },
                            parentId: {
                                required: true,
                                type: ()=>String
                            },
                            reactionType: {
                                required: true,
                                enum: t["./common/constants/index"].ReactionType
                            },
                            user: {
                                required: true,
                                type: ()=>String
                            },
                            content: {
                                required: true,
                                type: ()=>String
                            },
                            createdAt: {
                                required: true,
                                type: ()=>Date
                            },
                            updatedAt: {
                                required: true,
                                type: ()=>Date
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/comment/get-comment.dto"))),
                    {
                        "GetCommentDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/comment/create-comment.dto"))),
                    {
                        "CreateCommentDto": {
                            parentId: {
                                required: false,
                                type: ()=>String
                            },
                            content: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/comment/update-comment.dto"))),
                    {
                        "UpdateCommentDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/comment/comment-query.dto"))),
                    {
                        "CommentQueryDto": {
                            postId: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/reaction/list-reaction.dto"))),
                    {
                        "ListReactionDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/reaction/get-reaction.dto"))),
                    {
                        "GetReactionDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/reaction/create-reaction.dto"))),
                    {
                        "CreateReactionDto": {
                            type: {
                                required: true,
                                enum: t["./common/constants/index"].ReactionType
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/reaction/update-reaction.dto"))),
                    {
                        "UpdateReactionDto": {
                            id: {
                                required: true,
                                type: ()=>Number,
                                minimum: 1
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/dto/reaction/reaction-query.dto"))),
                    {
                        "ReactionQueryDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./cart/dto/create-cart.dto"))),
                    {
                        "CreateCartDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./cart/dto/update-cart.dto"))),
                    {
                        "UpdateCartDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./cart/dto/cart-query.dto"))),
                    {
                        "CartQueryDto": {
                            productId: {
                                required: true,
                                type: ()=>Number,
                                minimum: 1
                            },
                            userId: {
                                required: true,
                                type: ()=>Number,
                                minimum: 1
                            },
                            quantity: {
                                required: true,
                                type: ()=>Number,
                                minimum: 1
                            },
                            price: {
                                required: true,
                                type: ()=>Number,
                                minimum: 1
                            },
                            total: {
                                required: true,
                                type: ()=>Number,
                                minimum: 1
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./cart/dto/list-cart.dto"))),
                    {
                        "ListCartDto": {
                            id: {
                                required: true,
                                type: ()=>String
                            },
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            price: {
                                required: true,
                                type: ()=>Number
                            },
                            quantity: {
                                required: true,
                                type: ()=>Number
                            },
                            total: {
                                required: true,
                                type: ()=>Number
                            },
                            createdAt: {
                                required: true,
                                type: ()=>Date
                            },
                            updatedAt: {
                                required: true,
                                type: ()=>Date
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./cart/dto/get-cart.dto"))),
                    {
                        "GetCartDto": {
                            id: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./leaderboard/dto/create-leaderboard.dto"))),
                    {
                        "CreateLeaderboardDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./leaderboard/dto/update-leaderboard.dto"))),
                    {
                        "UpdateLeaderboardDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./badge/dto/create-badge.dto"))),
                    {
                        "CreateBadgeDto": {
                            name: {
                                required: true,
                                type: ()=>String
                            },
                            icon: {
                                required: true,
                                type: ()=>String
                            },
                            description: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./badge/dto/update-badge.dto"))),
                    {
                        "UpdateBadgeDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./badge/dto/badge-query.dto"))),
                    {
                        "BadgeQueryDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./badge/dto/list-badge.dto"))),
                    {
                        "ListBadgeDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./badge/dto/get-badge.dto"))),
                    {
                        "GetBadgeDto": {
                            id: {
                                required: true,
                                type: ()=>Number
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./challenge/dto/create-challenge.dto"))),
                    {
                        "CreateChallengeDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./challenge/dto/update-challenge.dto"))),
                    {
                        "UpdateChallengeDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./challenge/dto/challenge-query.dto"))),
                    {
                        "ChallengeQueryDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./challenge/dto/get-challenge.dto"))),
                    {
                        "GetChallengeDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./challenge/dto/list-challenge.dto"))),
                    {
                        "ListChallengeDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./community/dto/create-community.dto"))),
                    {
                        "CreateCommunityDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./community/dto/update-community.dto"))),
                    {
                        "UpdateCommunityDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./community/dto/community-query.dto"))),
                    {
                        "CommunityQueryDto": {
                            id: {
                                required: false,
                                type: ()=>Number,
                                minimum: 1
                            },
                            memberNumber: {
                                required: false,
                                type: ()=>Number,
                                minimum: 1
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./community/dto/list-community.dto"))),
                    {
                        "ListCommunityDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./community/dto/get-community.dto"))),
                    {
                        "GetCommunityDto": {
                            id: {
                                required: true,
                                type: ()=>String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./notification/dto/get-notification.dto"))),
                    {
                        "GetNotificationDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./notification/dto/notification-query.dto"))),
                    {
                        "GetNotificationQueryDto": {},
                        "DeleteNotificationQueryDto": {}
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./notification/dto/list-notification.dto"))),
                    {
                        "ListNotificationDto": {}
                    }
                ]
            ],
            "controllers": [
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./app.controller"))),
                    {
                        "AppController": {
                            "getApi": {
                                type: Object
                            },
                            "getStatus": {
                                type: String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./health/health.controller"))),
                    {
                        "HealthController": {
                            "check": {
                                type: Object
                            },
                            "checkResponse": {
                                type: Object
                            },
                            "checkDb": {
                                type: Object
                            },
                            "checkMem": {
                                type: Object
                            },
                            "checkStorage": {
                                type: Object
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./activity/activity.controller"))),
                    {
                        "ActivityController": {
                            "findAll": {
                                type: [
                                    t["./entities/activity.entity"].Activity
                                ]
                            },
                            "findOne": {
                                type: t["./entities/activity.entity"].Activity
                            },
                            "remove": {},
                            "removeAll": {}
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./product/product.controller"))),
                    {
                        "ProductController": {
                            "create": {
                                type: t["./entities/product.entity"].Product
                            },
                            "update": {
                                type: t["./entities/product.entity"].Product
                            },
                            "findAll": {
                                type: [
                                    t["./entities/product.entity"].Product
                                ]
                            },
                            "findOne": {
                                type: t["./entities/product.entity"].Product
                            },
                            "remove": {
                                type: t["./entities/product.entity"].Product
                            },
                            "removeAll": {}
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./auth/auth.controller"))),
                    {
                        "AuthController": {
                            "googleAuth": {},
                            "googleAuthRedirect": {
                                type: Object
                            },
                            "facebookAuth": {},
                            "login": {
                                type: t["./auth/dto/login.dto"].LoginResponseDto
                            },
                            "logout": {},
                            "register": {
                                type: t["./user/dto/get-user.dto"].GetUserDto
                            },
                            "refresh": {
                                type: t["./auth/dto/refresh.dto"].RefreshResponseDto
                            },
                            "verifyEmail": {},
                            "resendEmail": {},
                            "forgotPassword": {
                                type: t["./auth/dto/password.dto"].ForgotPasswordResponseDto
                            },
                            "resetPassword": {
                                type: t["./auth/dto/login.dto"].LoginResponseDto
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./user/user.controller"))),
                    {
                        "UserController": {
                            "updateProfile": {
                                type: t["./entities/user.entity"].User
                            },
                            "remove": {},
                            "findAll": {
                                type: [
                                    Object
                                ]
                            },
                            "findOne": {
                                type: t["./user/dto/get-user.dto"].GetUserDto
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./payment/payment.controller"))),
                    {
                        "PaymentController": {
                            "create": {
                                type: t["./entities/payment.entity"].Payment
                            },
                            "findAll": {
                                type: [
                                    t["./entities/payment.entity"].Payment
                                ]
                            },
                            "findOne": {
                                type: t["./entities/payment.entity"].Payment
                            },
                            "remove": {}
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./order/order.controller"))),
                    {
                        "OrderController": {
                            "create": {
                                type: t["./entities/order.entity"].Order
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./post/post.controller"))),
                    {
                        "PostController": {
                            "create": {
                                type: t["./post/dto/post/get-post.dto"].GetPostDto
                            },
                            "findAll": {
                                type: [
                                    t["./post/dto/post/list-post.dto"].ListPostDto
                                ]
                            },
                            "findOne": {
                                type: t["./post/dto/post/get-post.dto"].GetPostDto
                            },
                            "update": {
                                type: t["./post/dto/post/get-post.dto"].GetPostDto
                            },
                            "remove": {},
                            "findBySlug": {
                                type: t["./post/dto/post/get-post.dto"].GetPostDto
                            },
                            "comment": {
                                type: t["./post/dto/comment/get-comment.dto"].GetCommentDto
                            },
                            "getComments": {
                                type: [
                                    t["./post/dto/comment/list-comment.dto"].ListCommentDto
                                ]
                            },
                            "removeComment": {},
                            "react": {
                                type: t["./post/dto/reaction/get-reaction.dto"].GetReactionDto
                            },
                            "getReactions": {
                                type: [
                                    t["./entities/reaction.entity"].Reaction
                                ]
                            },
                            "removeReaction": {}
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./cart/cart.controller"))),
                    {
                        "CartController": {
                            "create": {
                                type: t["./entities/cart.entity"].Cart
                            },
                            "update": {
                                type: t["./entities/cart.entity"].Cart
                            },
                            "findAll": {
                                type: [
                                    t["./entities/cart.entity"].Cart
                                ]
                            },
                            "findOne": {
                                type: t["./entities/cart.entity"].Cart
                            },
                            "remove": {},
                            "removeAll": {}
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./leaderboard/leaderboard.controller"))),
                    {
                        "LeaderboardController": {
                            "create": {
                                type: String
                            },
                            "findAll": {
                                type: String
                            },
                            "findOne": {
                                type: String
                            },
                            "update": {
                                type: String
                            },
                            "remove": {
                                type: String
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./badge/badge.controller"))),
                    {
                        "BadgeController": {
                            "create": {
                                type: t["./entities/badge.entity"].Badge
                            },
                            "update": {
                                type: t["./entities/badge.entity"].Badge
                            },
                            "findOne": {
                                type: t["./entities/badge.entity"].Badge
                            },
                            "findAll": {
                                type: [
                                    t["./entities/badge.entity"].Badge
                                ]
                            },
                            "remove": {},
                            "removeAll": {}
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./challenge/challenge.controller"))),
                    {
                        "ChallengeController": {
                            "create": {
                                type: t["./entities/challenge.entity"].Challenge
                            },
                            "update": {
                                type: t["./entities/challenge.entity"].Challenge
                            },
                            "findOne": {
                                type: t["./entities/challenge.entity"].Challenge
                            },
                            "findAll": {
                                type: [
                                    t["./entities/challenge.entity"].Challenge
                                ]
                            },
                            "remove": {},
                            "removeAll": {}
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./profile/profile.controller"))),
                    {
                        "ProfileController": {
                            "getProfile": {
                                type: t["./entities/user.entity"].User
                            },
                            "updatePicture": {
                                type: t["./common/dto/file-upload.dto"].FileUploadResponseDto
                            },
                            "removePicture": {},
                            "getFollowing": {
                                type: [
                                    t["./entities/follower.entity"].Follower
                                ]
                            },
                            "getFollowers": {
                                type: [
                                    t["./entities/follower.entity"].Follower
                                ]
                            },
                            "followUser": {
                                type: t["./entities/follower.entity"].Follower
                            },
                            "unfollowUser": {
                                type: t["./entities/follower.entity"].Follower
                            },
                            "getBadges": {
                                type: [
                                    t["./entities/user-badge.entity"].UserBadge
                                ]
                            },
                            "addPaymentMethod": {
                                type: t["./entities/payment-method.entity"].PaymentMethod
                            },
                            "getPaymentMethods": {
                                type: [
                                    t["./entities/payment-method.entity"].PaymentMethod
                                ]
                            },
                            "getPaymentMethod": {
                                type: t["./entities/payment-method.entity"].PaymentMethod
                            },
                            "removePaymentMethod": {
                                type: t["./entities/payment-method.entity"].PaymentMethod
                            },
                            "getCommunities": {
                                type: [
                                    t["./entities/community-user.entity"].CommunityUser
                                ]
                            },
                            "getChallenges": {
                                type: [
                                    t["./entities/user-challenge.entity"].UserChallenge
                                ]
                            },
                            "getSocialAccounts": {
                                type: [
                                    t["./entities/social-account.entity"].SocialAccount
                                ]
                            },
                            "updatePaymentMethod": {
                                type: t["./entities/payment-method.entity"].PaymentMethod
                            },
                            "getInvoices": {
                                type: [
                                    t["./entities/payment.entity"].Payment
                                ]
                            },
                            "getShippingAddress": {
                                type: [
                                    t["./entities/shipping-address.entity"].ShippingAddress
                                ]
                            }
                        }
                    }
                ],
                [
                    Promise.resolve().then(()=>/*#__PURE__*/ _interop_require_wildcard(require("./community/community.controller"))),
                    {
                        "CommunityController": {
                            "findAll": {
                                type: [
                                    t["./entities/community.entity"].Community
                                ]
                            },
                            "findOne": {
                                type: t["./entities/community.entity"].Community
                            },
                            "update": {
                                type: t["./entities/community.entity"].Community
                            },
                            "remove": {},
                            "removeAll": {},
                            "create": {
                                type: t["./entities/community.entity"].Community
                            },
                            "join": {
                                type: t["./entities/community.entity"].Community
                            },
                            "leave": {
                                type: t["./entities/community.entity"].Community
                            },
                            "getMembers": {
                                type: [
                                    t["./entities/user.entity"].User
                                ]
                            },
                            "getMember": {
                                type: t["./entities/user.entity"].User
                            }
                        }
                    }
                ]
            ]
        }
    };
};

//# sourceMappingURL=metadata.js.map