declare const _default: () => Promise<{
    '@nestjs/swagger': {
        models: ((Promise<typeof import("./common/dto/error.dto.ts")> | {
            BadRequest: {
                statusCode: {
                    required: boolean;
                    type: () => NumberConstructor;
                    description: string;
                    default: number;
                };
                message: {
                    required: boolean;
                    type: () => ObjectConstructor;
                    description: string;
                };
                error: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
            };
            Unauthorized: {
                message: {
                    required: boolean;
                    type: () => StringConstructor;
                    default: string;
                };
                statusCode: {
                    required: boolean;
                    type: () => NumberConstructor;
                    default: number;
                };
            };
            Forbidden: {
                message: {
                    required: boolean;
                    type: () => StringConstructor;
                    default: string;
                };
                statusCode: {
                    required: boolean;
                    type: () => NumberConstructor;
                    default: number;
                };
            };
            NotFound: {
                message: {
                    required: boolean;
                    type: () => StringConstructor;
                    default: string;
                };
                statusCode: {
                    required: boolean;
                    type: () => NumberConstructor;
                    default: number;
                };
            };
            InternalServerError: {
                message: {
                    required: boolean;
                    type: () => StringConstructor;
                    default: string;
                };
                statusCode: {
                    required: boolean;
                    type: () => NumberConstructor;
                    default: number;
                };
            };
            Conflict: {
                message: {
                    required: boolean;
                    type: () => StringConstructor;
                    default: string;
                };
                statusCode: {
                    required: boolean;
                    type: () => NumberConstructor;
                    default: number;
                };
                error: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
            };
        })[] | (Promise<typeof import("./common/dto/pagination.dto")> | {
            PaginationQueryDto: {
                page: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                offset: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                limit: {
                    required: boolean;
                    type: () => NumberConstructor;
                    default: number;
                    minimum: number;
                    maximum: number;
                };
            };
            Pagination: {
                page: {
                    required: boolean;
                    type: () => NumberConstructor;
                    description: string;
                };
                limit: {
                    required: boolean;
                    type: () => NumberConstructor;
                    description: string;
                };
                total: {
                    required: boolean;
                    type: () => NumberConstructor;
                    description: string;
                };
                totalPages: {
                    required: boolean;
                    type: () => NumberConstructor;
                    description: string;
                };
                hasPrevPage: {
                    required: boolean;
                    type: () => BooleanConstructor;
                    description: string;
                };
                hasNextPage: {
                    required: boolean;
                    type: () => BooleanConstructor;
                    description: string;
                };
                links: {
                    required: boolean;
                    type: () => {
                        self: {
                            required: boolean;
                            type: () => StringConstructor;
                        };
                        first: {
                            required: boolean;
                            type: () => StringConstructor;
                        };
                        prev: {
                            required: boolean;
                            type: () => StringConstructor;
                        };
                        next: {
                            required: boolean;
                            type: () => StringConstructor;
                        };
                        last: {
                            required: boolean;
                            type: () => StringConstructor;
                        };
                    };
                    description: string;
                };
            };
            PaginatedResponseDto: {
                data: {
                    required: boolean;
                };
                pagination: {
                    required: boolean;
                    type: () => typeof import("./common/dto/pagination.dto").Pagination;
                };
            };
        })[] | (Promise<typeof import("./common/dto/success-response.dto")> | {
            MappedData: {
                data: {
                    required: boolean;
                };
            };
        })[] | (Promise<typeof import("./common/dto/file-upload.dto")> | {
            FileUploadDto: {
                file: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
            };
            FileUploadResponseDto: {
                url: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
            };
        })[] | (Promise<typeof import("./common/dto/base-query.dto")> | {
            BaseQueryDto: {
                sort: {
                    required: boolean;
                    type: () => StringConstructor;
                    pattern: string;
                };
                from: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                to: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                lastDays: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                fromTime: {
                    required: boolean;
                    type: () => StringConstructor;
                    pattern: string;
                };
                toTime: {
                    required: boolean;
                    type: () => StringConstructor;
                    pattern: string;
                };
                dateField: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                group: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./common/dto/search-query.dto")> | {
            SearchQueryDto: {
                search: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./entities/base.entity")> | {
            Base: {
                id: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                createdAt: {
                    required: boolean;
                    type: () => DateConstructor;
                    default: Date;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                    default: Date;
                };
            };
        })[] | (Promise<typeof import("./entities/user.entity")> | {
            User: {
                id: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                userId: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                email: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                username: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                password: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                firstName: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                lastName: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                phoneNo: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                picture: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                role: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Role;
                };
                balance: {
                    required: boolean;
                    type: () => NumberConstructor;
                    default: number;
                };
                gender: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Gender;
                };
                dob: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                isBlockedUntil: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                isVerified: {
                    required: boolean;
                    type: () => BooleanConstructor;
                    default: boolean;
                };
                emailVerifiedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                phoneNoVerifiedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                joinedAt: {
                    required: boolean;
                    type: () => ObjectConstructor;
                    default: Date;
                };
                updatedAt: {
                    required: boolean;
                    type: () => ObjectConstructor;
                    default: Date;
                };
                billingAddress: {
                    required: boolean;
                    type: () => typeof import("./entities/billing-address.entity").BillingAddress;
                };
                shippingAddresses: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                badges: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                communities: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                followers: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                following: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                socialAccounts: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                challenges: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
            };
        })[] | (Promise<typeof import("./entities/activity.entity")> | {
            Activity: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                priority: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Priority;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/address.entity")> | {
            Address: {
                street: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                city: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                state: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                zip: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                country: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./entities/badge.entity")> | {
            Badge: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                icon: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                issuer: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/billing-address.entity")> | {
            BillingAddress: {
                address: {
                    required: boolean;
                    type: () => typeof import("./entities/address.entity").Address;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/product.entity")> | {
            Product: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                price: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                image: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                category: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                stock: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                rating: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                seller: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
                carts: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
            };
        })[] | (Promise<typeof import("./entities/cart.entity")> | {
            Cart: {
                quantity: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                totalPrice: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                status: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").CartStatus;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
                products: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
            };
        })[] | (Promise<typeof import("./entities/reaction.entity")> | {
            Reaction: {
                userId: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                targetId: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                type: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").ReactionType;
                };
            };
        })[] | (Promise<typeof import("./entities/comment.entity")> | {
            Comment: {
                id: {
                    required: boolean;
                    type: () => BigIntConstructor;
                };
                targetId: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                parentId: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                content: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/challenge.entity")> | {
            Challenge: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                image: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                points: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                creator: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/community.entity")> | {
            Community: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                image: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                type: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").CommunityType;
                };
                rating: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                creator: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
                members: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
            };
        })[] | (Promise<typeof import("./entities/community-user.entity")> | {
            CommunityUser: {
                role: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").CommunityRole;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
                community: {
                    required: boolean;
                    type: () => typeof import("./entities/community.entity").Community;
                };
            };
        })[] | (Promise<typeof import("./entities/login-device.entity")> | {
            LoginDevice: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                type: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").DeviceType;
                };
                loginIp: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                loginTime: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                loginLocation: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                lastLogin: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/follower.entity")> | {
            Follower: {
                follower: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/notification.entity")> | {
            Notification: {
                title: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                type: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").NotificationType;
                };
                priority: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Priority;
                };
                status: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").NotificationStatus;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/order.entity")> | {
            Order: {
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
                totalPrice: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                status: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").OrderStatus;
                };
                paymentMethod: {
                    required: boolean;
                    type: () => typeof import("./entities/payment-method.entity").PaymentMethod;
                };
                items: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                shippingAddress: {
                    required: boolean;
                    type: () => typeof import("./entities/shipping-address.entity").ShippingAddress;
                };
            };
        })[] | (Promise<typeof import("./entities/order-item.entity")> | {
            OrderItem: {
                order: {
                    required: boolean;
                    type: () => typeof import("./entities/order.entity").Order;
                };
                product: {
                    required: boolean;
                    type: () => typeof import("./entities/product.entity").Product;
                };
                quantity: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                price: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
            };
        })[] | (Promise<typeof import("./entities/payment.entity")> | {
            Payment: {
                amount: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                currency: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
                paymentMethod: {
                    required: boolean;
                    type: () => typeof import("./entities/payment-method.entity").PaymentMethod;
                };
            };
        })[] | (Promise<typeof import("./entities/payment-method.entity")> | {
            PaymentMethod: {
                cardHolder: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                cardNumber: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                cvv: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                serializedCardNumber: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                expirationDate: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/post.entity")> | {
            Post: {
                slug: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                title: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                content: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                image: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                author: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/reply.entity")> | {
            Reply: {
                content: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/shipping-address.entity")> | {
            ShippingAddress: {
                address: {
                    required: boolean;
                    type: () => typeof import("./entities/address.entity").Address;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
                orders: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
            };
        })[] | (Promise<typeof import("./entities/social-account.entity")> | {
            SocialAccount: {
                providerId: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                provider: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/token.entity")> | {
            Token: {
                otp: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                type: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").TokenType;
                };
                count: {
                    required: boolean;
                    type: () => NumberConstructor;
                    default: number;
                };
                numericOtp: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                expiresAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/user-badge.entity")> | {
            UserBadge: {
                badge: {
                    required: boolean;
                    type: () => typeof import("./entities/badge.entity").Badge;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
                visible: {
                    required: boolean;
                    type: () => BooleanConstructor;
                    default: boolean;
                };
            };
        })[] | (Promise<typeof import("./entities/user-challenge.entity")> | {
            UserChallenge: {
                challengeId: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                completed: {
                    required: boolean;
                    type: () => BooleanConstructor;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./entities/user-login.entity")> | {
            UserLogin: {
                lastLogin: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                lastLoginIp: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                lastLoginLocation: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                sessions: {
                    required: boolean;
                    type: () => typeof import("./entities/login-device.entity").LoginDevice;
                };
                user: {
                    required: boolean;
                    type: () => typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./activity/dto/activity-query.dto")> | {
            GetActivityQueryDto: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                priority: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Priority;
                };
            };
            DeleteActivityQueryDto: {};
        })[] | (Promise<typeof import("./activity/dto/list-activity.dto")> | {
            ListActivityDto: {
                id: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                priority: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Priority;
                };
                createdAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./activity/dto/get-activity.dto")> | {
            GetActivityDto: {};
        })[] | (Promise<typeof import("./product/dto/create-product.dto")> | {
            CreateProductDto: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                price: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                category: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                stock: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
            };
        })[] | (Promise<typeof import("./product/dto/update-product.dto")> | {
            UpdateProductDto: {};
        })[] | (Promise<typeof import("./product/dto/product-query.dto")> | {
            ProductQueryDto: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                price: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                quantity: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
            };
        })[] | (Promise<typeof import("./product/dto/get-product.dto")> | {
            GetProductDto: {
                id: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                rating: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                seller: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                carts: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
            };
        })[] | (Promise<typeof import("./product/dto/list-product.dto")> | {
            ListProductDto: {};
        })[] | (Promise<typeof import("./user/dto/create-user.dto")> | {
            CreateUserDto: {
                firstName: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                lastName: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                username: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                email: {
                    required: boolean;
                    type: () => StringConstructor;
                    format: string;
                };
                password: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                phoneNo: {
                    required: boolean;
                    type: () => StringConstructor;
                    format: string;
                };
            };
        })[] | (Promise<typeof import("./user/dto/get-user.dto")> | {
            GetUserDto: {
                username: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                firstName: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                lastName: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                picture: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                role: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Role;
                };
                gender: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Gender;
                };
                joinedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./user/dto/update-user.dto")> | {
            UpdateUserDto: {
                dob: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                gender: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Gender;
                };
            };
        })[] | (Promise<typeof import("./user/dto/list-user.dto")> | {
            ListUserDto: {
                username: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                firstName: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                lastName: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                role: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Role;
                };
                gender: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Gender;
                };
            };
        })[] | (Promise<typeof import("./user/dto/user-query.dto")> | {
            UserQueryDto: {
                role: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Role;
                };
                isVerified: {
                    required: boolean;
                    type: () => BooleanConstructor;
                };
                gender: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").Gender;
                };
                dateField: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./profile/dto/get-profile.dto")> | {
            GetProfileDto: {
                userId: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                email: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                phoneNo: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                balance: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                isVerified: {
                    required: boolean;
                    type: () => BooleanConstructor;
                };
                emailVerifiedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                phoneNoVerifiedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                challengeCount: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                followingCount: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                followerCount: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                badgeCount: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./profile/dto/address/create-address.dto")> | {
            CreateAddressDto: {
                street: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                city: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                state: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                zip: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                country: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./profile/dto/address/update-address.dto")> | {
            UpdateAddressDto: {};
        })[] | (Promise<typeof import("./profile/dto/address/get-address.dto")> | {
            GetAddressDto: {
                id: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                createdAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                address: {
                    required: boolean;
                    type: () => typeof import("./entities/address.entity").Address;
                };
            };
        })[] | (Promise<typeof import("./profile/dto/get-social-account.dto")> | {
            GetSocialAccountDto: {
                providerId: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                provider: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./auth/dto/login.dto")> | {
            LoginDto: {
                email: {
                    required: boolean;
                    type: () => StringConstructor;
                    format: string;
                };
                password: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                deviceId: {
                    required: boolean;
                    type: () => NumberConstructor;
                    description: string;
                };
            };
            LoginResponseDto: {
                userId: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
                accessToken: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
                refreshToken: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
            };
        })[] | (Promise<typeof import("./auth/dto/refresh.dto")> | {
            RefreshDto: {
                refreshToken: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
            };
            RefreshResponseDto: {
                accessToken: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
                expiresIn: {
                    required: boolean;
                    type: () => NumberConstructor;
                    description: string;
                };
            };
        })[] | (Promise<typeof import("./auth/dto/logout.dto")> | {
            LogoutDto: {
                id: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                token: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./auth/dto/password.dto")> | {
            ResetPasswordDto: {
                otp: {
                    required: boolean;
                    type: () => StringConstructor;
                    pattern: string;
                };
            };
            ForgotPasswordDto: {};
            ForgotPasswordResponseDto: {
                message: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                passwordResetCount: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
            };
        })[] | (Promise<typeof import("./auth/dto/verify-email.dto")> | {
            VerifyEmailDto: {};
            ResendEmailDto: {};
        })[] | (Promise<typeof import("./payment/dto/methods/add-payment-method.dto")> | {
            AddPaymentMethodDto: {
                cardNumber: {
                    required: boolean;
                    type: () => StringConstructor;
                    pattern: string;
                };
                cardHolder: {
                    required: boolean;
                    type: () => StringConstructor;
                    pattern: string;
                };
                expirationDate: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                cvv: {
                    required: boolean;
                    type: () => StringConstructor;
                    minimum: number;
                    maximum: number;
                };
            };
        })[] | (Promise<typeof import("./payment/dto/methods/get-payment-method.dto")> | {
            GetPaymentMethodDto: {
                id: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                cardName: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                cardNumber: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                expirationDate: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                createdAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./payment/dto/methods/update-payment-method.dto")> | {
            UpdatePaymentMethodDto: {};
        })[] | (Promise<typeof import("./payment/dto/payments/create-payment.dto")> | {
            CreatePaymentDto: {
                amount: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                paymentMethodId: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                currency: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./payment/dto/payments/get-payment.dto")> | {
            GetPaymentDto: {};
        })[] | (Promise<typeof import("./order/dto/create-order.dto")> | {
            CreateOrderDto: {
                cartId: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
            };
        })[] | (Promise<typeof import("./order/dto/update-order.dto")> | {
            UpdateOrderDto: {};
        })[] | (Promise<typeof import("./order/dto/get-order.dto")> | {
            GetOrderDto: {};
        })[] | (Promise<typeof import("./order/dto/list-order.dto")> | {
            ListOrderDto: {};
        })[] | (Promise<typeof import("./order/dto/order-query.dto")> | {
            OrderQueryDto: {
                date: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./post/dto/post/list-post.dto")> | {
            ListPostDto: {
                id: {
                    required: boolean;
                    type: () => ObjectConstructor;
                };
                title: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                slug: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                image: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                author: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                createdAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./post/dto/post/get-post.dto")> | {
            GetPostDto: {
                content: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./post/dto/post/create-post.dto")> | {
            CreatePostDto: {
                title: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
                content: {
                    required: boolean;
                    type: () => StringConstructor;
                    description: string;
                };
            };
        })[] | (Promise<typeof import("./post/dto/post/update-post.dto")> | {
            UpdatePostDto: {};
        })[] | (Promise<typeof import("./post/dto/post/post-query.dto")> | {
            PostQueryDto: {
                author: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                date: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./post/dto/comment/list-comment.dto")> | {
            ListCommentDto: {
                targetId: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                parentId: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                reactionType: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").ReactionType;
                };
                user: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                content: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                createdAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./post/dto/comment/get-comment.dto")> | {
            GetCommentDto: {};
        })[] | (Promise<typeof import("./post/dto/comment/create-comment.dto")> | {
            CreateCommentDto: {
                parentId: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                content: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./post/dto/comment/update-comment.dto")> | {
            UpdateCommentDto: {};
        })[] | (Promise<typeof import("./post/dto/comment/comment-query.dto")> | {
            CommentQueryDto: {
                postId: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./post/dto/reaction/list-reaction.dto")> | {
            ListReactionDto: {};
        })[] | (Promise<typeof import("./post/dto/reaction/get-reaction.dto")> | {
            GetReactionDto: {};
        })[] | (Promise<typeof import("./post/dto/reaction/create-reaction.dto")> | {
            CreateReactionDto: {
                type: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").ReactionType;
                };
            };
        })[] | (Promise<typeof import("./post/dto/reaction/update-reaction.dto")> | {
            UpdateReactionDto: {
                id: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
            };
        })[] | (Promise<typeof import("./post/dto/reaction/reaction-query.dto")> | {
            ReactionQueryDto: {};
        })[] | (Promise<typeof import("./cart/dto/create-cart.dto")> | {
            CreateCartDto: {};
        })[] | (Promise<typeof import("./cart/dto/update-cart.dto")> | {
            UpdateCartDto: {};
        })[] | (Promise<typeof import("./cart/dto/cart-query.dto")> | {
            CartQueryDto: {
                productId: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                userId: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                quantity: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                price: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                total: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
            };
        })[] | (Promise<typeof import("./cart/dto/list-cart.dto")> | {
            ListCartDto: {
                id: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                price: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                quantity: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                total: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                createdAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./cart/dto/get-cart.dto")> | {
            GetCartDto: {};
        })[] | (Promise<typeof import("./leaderboard/dto/create-leaderboard.dto")> | {
            CreateLeaderboardDto: {};
        })[] | (Promise<typeof import("./leaderboard/dto/update-leaderboard.dto")> | {
            UpdateLeaderboardDto: {};
        })[] | (Promise<typeof import("./badge/dto/create-badge.dto")> | {
            CreateBadgeDto: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./badge/dto/update-badge.dto")> | {
            UpdateBadgeDto: {};
        })[] | (Promise<typeof import("./badge/dto/badge-query.dto")> | {
            BadgeQueryDto: {};
        })[] | (Promise<typeof import("./badge/dto/get-badge.dto")> | {
            GetBadgeDto: {
                id: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                icon: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                issuerId: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
            };
        })[] | (Promise<typeof import("./badge/dto/list-badge.dto")> | {
            ListBadgeDto: {};
        })[] | (Promise<typeof import("./community/dto/create-community.dto")> | {
            CreateCommunityDto: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                type: {
                    required: boolean;
                    enum: typeof import("./common/constants/index").CommunityType;
                };
            };
        })[] | (Promise<typeof import("./community/dto/update-community.dto")> | {
            UpdateCommunityDto: {};
        })[] | (Promise<typeof import("./community/dto/community-query.dto")> | {
            CommunityQueryDto: {
                id: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
                memberNumber: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
            };
        })[] | (Promise<typeof import("./community/dto/list-community.dto")> | {
            ListCommunityDto: {};
        })[] | (Promise<typeof import("./community/dto/get-community.dto")> | {
            GetCommunityDto: {
                id: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                image: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                createdAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./challenge/dto/create-challenge.dto")> | {
            CreateChallengeDto: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                points: {
                    required: boolean;
                    type: () => NumberConstructor;
                    minimum: number;
                };
            };
        })[] | (Promise<typeof import("./challenge/dto/update-challenge.dto")> | {
            UpdateChallengeDto: {};
        })[] | (Promise<typeof import("./challenge/dto/challenge-query.dto")> | {
            ChallengeQueryDto: {};
        })[] | (Promise<typeof import("./challenge/dto/get-challenge.dto")> | {
            GetChallengeDto: {
                name: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                description: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                image: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                points: {
                    required: boolean;
                    type: () => NumberConstructor;
                };
                creator: {
                    required: boolean;
                    type: () => StringConstructor;
                };
                createdAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
                updatedAt: {
                    required: boolean;
                    type: () => DateConstructor;
                };
            };
        })[] | (Promise<typeof import("./challenge/dto/list-challenge.dto")> | {
            ListChallengeDto: {};
        })[] | (Promise<typeof import("./notification/dto/get-notification.dto")> | {
            GetNotificationDto: {};
        })[] | (Promise<typeof import("./notification/dto/notification-query.dto")> | {
            GetNotificationQueryDto: {};
            DeleteNotificationQueryDto: {};
        })[] | (Promise<typeof import("./notification/dto/list-notification.dto")> | {
            ListNotificationDto: {};
        })[])[];
        controllers: ((Promise<typeof import("./app.controller")> | {
            AppController: {
                getApi: {
                    type: ObjectConstructor;
                };
                getStatus: {
                    type: StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./health/health.controller")> | {
            HealthController: {
                check: {
                    type: ObjectConstructor;
                };
                checkResponse: {
                    type: ObjectConstructor;
                };
                checkDb: {
                    type: ObjectConstructor;
                };
                checkMem: {
                    type: ObjectConstructor;
                };
                checkStorage: {
                    type: ObjectConstructor;
                };
            };
        })[] | (Promise<typeof import("./activity/activity.controller")> | {
            ActivityController: {
                findAll: {
                    type: ObjectConstructor[];
                };
                findOne: {
                    type: typeof import("./entities/activity.entity").Activity;
                };
                remove: {};
                removeAll: {};
            };
        })[] | (Promise<typeof import("./product/product.controller")> | {
            ProductController: {
                create: {
                    type: typeof import("./entities/product.entity").Product;
                };
                update: {
                    type: typeof import("./entities/product.entity").Product;
                };
                updatePicture: {
                    type: typeof import("./common/dto/file-upload.dto").FileUploadResponseDto;
                };
                removePostImage: {};
                findAll: {
                    type: typeof import("./entities/product.entity").Product[];
                };
                findOne: {
                    type: typeof import("./entities/product.entity").Product;
                };
                remove: {};
                removeAll: {};
            };
        })[] | (Promise<typeof import("./auth/auth.controller")> | {
            AuthController: {
                googleAuth: {};
                googleAuthRedirect: {
                    type: ObjectConstructor;
                };
                facebookAuth: {};
                login: {
                    type: typeof import("./auth/dto/login.dto").LoginResponseDto;
                };
                logout: {};
                register: {
                    type: typeof import("./profile/dto/get-profile.dto").GetProfileDto;
                };
                refresh: {
                    type: typeof import("./auth/dto/refresh.dto").RefreshResponseDto;
                };
                verifyEmail: {};
                resendEmail: {};
                forgotPassword: {
                    type: typeof import("./auth/dto/password.dto").ForgotPasswordResponseDto;
                };
                resetPassword: {
                    type: typeof import("./auth/dto/login.dto").LoginResponseDto;
                };
            };
        })[] | (Promise<typeof import("./user/user.controller")> | {
            UserController: {
                updateProfile: {
                    type: typeof import("./user/dto/get-user.dto").GetUserDto;
                };
                remove: {};
                findAll: {
                    type: ObjectConstructor[];
                };
                findOne: {
                    type: typeof import("./user/dto/get-user.dto").GetUserDto;
                };
            };
        })[] | (Promise<typeof import("./payment/payment.controller")> | {
            PaymentController: {
                create: {
                    type: typeof import("./entities/payment.entity").Payment;
                };
                findAll: {
                    type: typeof import("./entities/payment.entity").Payment[];
                };
                findOne: {
                    type: typeof import("./entities/payment.entity").Payment;
                };
                remove: {};
            };
        })[] | (Promise<typeof import("./order/order.controller")> | {
            OrderController: {
                create: {
                    type: typeof import("./entities/order.entity").Order;
                };
            };
        })[] | (Promise<typeof import("./post/post.controller")> | {
            PostController: {
                create: {
                    type: typeof import("./post/dto/post/get-post.dto").GetPostDto;
                };
                findAll: {
                    type: typeof import("./post/dto/post/list-post.dto").ListPostDto[];
                };
                findOne: {
                    type: typeof import("./post/dto/post/get-post.dto").GetPostDto;
                };
                update: {
                    type: typeof import("./post/dto/post/get-post.dto").GetPostDto;
                };
                remove: {};
                findBySlug: {
                    type: typeof import("./post/dto/post/get-post.dto").GetPostDto;
                };
                updatePicture: {
                    type: typeof import("./common/dto/file-upload.dto").FileUploadResponseDto;
                };
                removePostImage: {};
                comment: {
                    type: typeof import("./post/dto/comment/get-comment.dto").GetCommentDto;
                };
                getComments: {
                    type: typeof import("./post/dto/comment/list-comment.dto").ListCommentDto[];
                };
                removeComment: {};
                react: {
                    type: typeof import("./post/dto/reaction/get-reaction.dto").GetReactionDto;
                };
                getReactions: {
                    type: typeof import("./entities/reaction.entity").Reaction[];
                };
                removeReaction: {};
            };
        })[] | (Promise<typeof import("./cart/cart.controller")> | {
            CartController: {
                create: {
                    type: typeof import("./entities/cart.entity").Cart;
                };
                update: {
                    type: typeof import("./entities/cart.entity").Cart;
                };
                findAll: {
                    type: typeof import("./entities/cart.entity").Cart[];
                };
                findOne: {
                    type: typeof import("./entities/cart.entity").Cart;
                };
                remove: {};
                removeAll: {};
            };
        })[] | (Promise<typeof import("./leaderboard/leaderboard.controller")> | {
            LeaderboardController: {
                create: {
                    type: StringConstructor;
                };
                findAll: {
                    type: StringConstructor;
                };
                findOne: {
                    type: StringConstructor;
                };
                update: {
                    type: StringConstructor;
                };
                remove: {
                    type: StringConstructor;
                };
            };
        })[] | (Promise<typeof import("./badge/badge.controller")> | {
            BadgeController: {
                findAssignable: {
                    type: typeof import("./entities/badge.entity").Badge[];
                };
                create: {
                    type: typeof import("./entities/badge.entity").Badge;
                };
                update: {
                    type: typeof import("./entities/badge.entity").Badge;
                };
                findOne: {
                    type: typeof import("./entities/badge.entity").Badge;
                };
                findAll: {
                    type: typeof import("./entities/badge.entity").Badge[];
                };
                updatePicture: {
                    type: typeof import("./common/dto/file-upload.dto").FileUploadResponseDto;
                };
                removePostImage: {};
                remove: {};
                assign: {};
                unassign: {};
                removeAll: {};
            };
        })[] | (Promise<typeof import("./community/community.controller")> | {
            CommunityController: {
                create: {
                    type: typeof import("./entities/community.entity").Community;
                };
                findAll: {
                    type: typeof import("./entities/community.entity").Community[];
                };
                findOne: {
                    type: typeof import("./entities/community.entity").Community;
                };
                update: {
                    type: typeof import("./entities/community.entity").Community;
                };
                remove: {};
                removeAll: {};
                updatePicture: {
                    type: typeof import("./common/dto/file-upload.dto").FileUploadResponseDto;
                };
                removePostImage: {};
                join: {
                    type: typeof import("./entities/community.entity").Community;
                };
                leave: {};
                getMembers: {
                    type: typeof import("./entities/user.entity").User[];
                };
                getMember: {
                    type: typeof import("./entities/user.entity").User;
                };
            };
        })[] | (Promise<typeof import("./challenge/challenge.controller")> | {
            ChallengeController: {
                create: {
                    type: typeof import("./entities/challenge.entity").Challenge;
                };
                update: {
                    type: typeof import("./entities/challenge.entity").Challenge;
                };
                findOne: {
                    type: typeof import("./entities/challenge.entity").Challenge;
                };
                findAll: {
                    type: typeof import("./entities/challenge.entity").Challenge[];
                };
                remove: {};
                removeAll: {};
            };
        })[] | (Promise<typeof import("./profile/profile.controller")> | {
            ProfileController: {
                getProfile: {};
                updatePicture: {
                    type: typeof import("./common/dto/file-upload.dto").FileUploadResponseDto;
                };
                removePicture: {};
                getPosts: {
                    type: typeof import("./post/dto/post/list-post.dto").ListPostDto[];
                };
                getFollowing: {
                    type: ObjectConstructor[];
                };
                getFollowers: {
                    type: ObjectConstructor[];
                };
                followUser: {
                    type: ObjectConstructor;
                };
                unfollowUser: {};
                getBadges: {
                    type: ObjectConstructor[];
                };
                addPaymentMethod: {
                    type: typeof import("./entities/payment-method.entity").PaymentMethod;
                };
                getPaymentMethods: {
                    type: typeof import("./entities/payment-method.entity").PaymentMethod[];
                };
                getPaymentMethod: {
                    type: typeof import("./entities/payment-method.entity").PaymentMethod;
                };
                removePaymentMethod: {};
                getCommunities: {};
                getChallenges: {};
                getSocialAccounts: {};
                updatePaymentMethod: {
                    type: typeof import("./entities/payment-method.entity").PaymentMethod;
                };
                getInvoices: {
                    type: typeof import("./entities/payment.entity").Payment[];
                };
                getShippingAddress: {};
                addShippingAddress: {
                    type: typeof import("./entities/shipping-address.entity").ShippingAddress;
                };
                updateShippingAddress: {};
                removeShippingAddress: {};
                getBillingAddress: {
                    type: ObjectConstructor;
                };
                updateBillingAddress: {
                    type: ObjectConstructor;
                };
                removeBillingAddress: {};
            };
        })[])[];
    };
}>;
export default _default;
