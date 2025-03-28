/* eslint-disable */
export default async () => {
  const t = {
    ['./common/dto/pagination.dto']: await import(
      './common/dto/pagination.dto'
    ),
    ['./common/constants/index']: await import('./common/constants/index'),
    ['./entities/billing-address.entity']: await import(
      './entities/billing-address.entity'
    ),
    ['./entities/user.entity']: await import('./entities/user.entity'),
    ['./entities/address.entity']: await import('./entities/address.entity'),
    ['./entities/community.entity']: await import(
      './entities/community.entity'
    ),
    ['./entities/payment-method.entity']: await import(
      './entities/payment-method.entity'
    ),
    ['./entities/shipping-address.entity']: await import(
      './entities/shipping-address.entity'
    ),
    ['./entities/order.entity']: await import('./entities/order.entity'),
    ['./entities/product.entity']: await import('./entities/product.entity'),
    ['./entities/badge.entity']: await import('./entities/badge.entity'),
    ['./entities/login-device.entity']: await import(
      './entities/login-device.entity'
    ),
    ['./entities/activity.entity']: await import('./entities/activity.entity'),
    ['./common/dto/file-upload.dto']: await import(
      './common/dto/file-upload.dto'
    ),
    ['./auth/dto/login.dto']: await import('./auth/dto/login.dto'),
    ['./profile/dto/get-profile.dto']: await import(
      './profile/dto/get-profile.dto'
    ),
    ['./auth/dto/refresh.dto']: await import('./auth/dto/refresh.dto'),
    ['./auth/dto/password.dto']: await import('./auth/dto/password.dto'),
    ['./user/dto/get-user.dto']: await import('./user/dto/get-user.dto'),
    ['./entities/payment.entity']: await import('./entities/payment.entity'),
    ['./post/dto/post/get-post.dto']: await import(
      './post/dto/post/get-post.dto'
    ),
    ['./post/dto/post/list-post.dto']: await import(
      './post/dto/post/list-post.dto'
    ),
    ['./post/dto/comment/get-comment.dto']: await import(
      './post/dto/comment/get-comment.dto'
    ),
    ['./post/dto/comment/list-comment.dto']: await import(
      './post/dto/comment/list-comment.dto'
    ),
    ['./post/dto/reaction/get-reaction.dto']: await import(
      './post/dto/reaction/get-reaction.dto'
    ),
    ['./entities/reaction.entity']: await import('./entities/reaction.entity'),
    ['./entities/cart.entity']: await import('./entities/cart.entity'),
    ['./entities/challenge.entity']: await import(
      './entities/challenge.entity'
    ),
  };
  return {
    '@nestjs/swagger': {
      models: [
        [
          import('./common/dto/error.dto.ts'),
          {
            BadRequest: {
              statusCode: {
                required: true,
                type: () => Number,
                description: 'The status code of the error',
                default: 400,
              },
              message: {
                required: true,
                type: () => Object,
                description:
                  'The error message. Returns an array of strings if the error is a validation error.',
              },
              error: {
                required: true,
                type: () => String,
                description: 'The error name',
              },
            },
            Unauthorized: {
              message: {
                required: true,
                type: () => String,
                default: 'Unauthorized',
              },
              statusCode: { required: true, type: () => Number, default: 401 },
            },
            Forbidden: {
              message: {
                required: true,
                type: () => String,
                default: 'Forbidden',
              },
              statusCode: { required: true, type: () => Number, default: 403 },
            },
            NotFound: {
              message: {
                required: true,
                type: () => String,
                default: 'Not Found',
              },
              statusCode: { required: true, type: () => Number, default: 404 },
            },
            InternalServerError: {
              message: {
                required: true,
                type: () => String,
                default: 'Internal Server Error',
              },
              statusCode: { required: true, type: () => Number, default: 500 },
            },
            Conflict: {
              message: {
                required: true,
                type: () => String,
                default: 'Conflict',
              },
              statusCode: { required: true, type: () => Number, default: 400 },
              error: {
                required: true,
                type: () => String,
                description: 'The error name',
              },
            },
          },
        ],
        [
          import('./common/dto/pagination.dto'),
          {
            PaginationQueryDto: {
              page: { required: false, type: () => Number, minimum: 1 },
              offset: { required: false, type: () => Number, minimum: 1 },
              limit: {
                required: false,
                type: () => Number,
                default: 50,
                minimum: 10,
                maximum: 100,
              },
            },
            Pagination: {
              page: {
                required: true,
                type: () => Number,
                description: 'The current page number',
              },
              limit: {
                required: true,
                type: () => Number,
                description: 'Number of items per page',
              },
              total: {
                required: true,
                type: () => Number,
                description: 'Total number of items',
              },
              totalPages: {
                required: true,
                type: () => Number,
                description: 'Total number of pages',
              },
              hasPrevPage: {
                required: true,
                type: () => Boolean,
                description: 'True if there is a previous page',
              },
              hasNextPage: {
                required: true,
                type: () => Boolean,
                description: 'True if there is a next page',
              },
              links: {
                required: true,
                type: () => ({
                  self: { required: true, type: () => String },
                  first: { required: true, type: () => String },
                  prev: { required: true, type: () => String },
                  next: { required: true, type: () => String },
                  last: { required: true, type: () => String },
                }),
                description:
                  'Links to navigate to the first, last, previous and next pages',
              },
            },
            PaginatedResponseDto: {
              data: { required: true },
              pagination: {
                required: true,
                type: () => t['./common/dto/pagination.dto'].Pagination,
              },
            },
          },
        ],
        [
          import('./common/dto/success-response.dto'),
          { MappedData: { data: { required: true } } },
        ],
        [
          import('./common/dto/file-upload.dto'),
          {
            FileUploadDto: { file: { required: true, type: () => Object } },
            FileUploadResponseDto: {
              url: {
                required: true,
                type: () => String,
                description: 'The URL of the uploaded file',
              },
            },
          },
        ],
        [
          import('./common/dto/base-query.dto'),
          {
            BaseQueryDto: {
              sort: {
                required: false,
                type: () => String,
                pattern:
                  '/^(-?[a-zA-Z][a-zA-Z0-9_]*)(,(-?[a-zA-Z][a-zA-Z0-9_]*))*$/',
              },
              from: { required: false, type: () => String },
              to: { required: false, type: () => String },
              lastDays: { required: false, type: () => Number, minimum: 1 },
              fromTime: {
                required: false,
                type: () => String,
                pattern: '/^([0-1][1-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/',
              },
              toTime: {
                required: false,
                type: () => String,
                pattern: '/^([0-1][1-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/',
              },
              dateField: { required: false, type: () => String },
              group: { required: false, type: () => String },
            },
          },
        ],
        [
          import('./common/dto/search-query.dto'),
          {
            SearchQueryDto: { search: { required: false, type: () => String } },
          },
        ],
        [
          import('./entities/base.entity'),
          {
            Base: {
              id: { required: false, type: () => Object },
              createdAt: {
                required: false,
                type: () => Date,
                default: new Date(),
              },
              updatedAt: {
                required: false,
                type: () => Date,
                default: new Date(),
              },
            },
          },
        ],
        [
          import('./entities/user.entity'),
          {
            User: {
              id: { required: false, type: () => Number },
              userId: { required: false, type: () => String },
              email: { required: true, type: () => String },
              username: { required: true, type: () => String },
              password: { required: false, type: () => String },
              firstName: { required: false, type: () => String },
              lastName: { required: false, type: () => String },
              phoneNo: { required: false, type: () => String },
              picture: { required: false, type: () => String },
              role: {
                required: false,
                enum: t['./common/constants/index'].Role,
              },
              balance: { required: false, type: () => Number, default: 0 },
              gender: {
                required: false,
                enum: t['./common/constants/index'].Gender,
              },
              dob: { required: false, type: () => Date },
              isBlockedUntil: { required: false, type: () => Date },
              isVerified: {
                required: false,
                type: () => Boolean,
                default: false,
              },
              emailVerifiedAt: { required: false, type: () => Date },
              phoneNoVerifiedAt: { required: false, type: () => Date },
              joinedAt: {
                required: true,
                type: () => Object,
                default: new Date(),
              },
              updatedAt: {
                required: true,
                type: () => Object,
                default: new Date(),
              },
              billingAddress: {
                required: false,
                type: () =>
                  t['./entities/billing-address.entity'].BillingAddress,
              },
              shippingAddresses: { required: true, type: () => Object },
              badges: { required: true, type: () => Object },
              communities: { required: true, type: () => Object },
              followers: { required: true, type: () => Object },
              following: { required: true, type: () => Object },
              socialAccounts: { required: true, type: () => Object },
              challenges: { required: true, type: () => Object },
            },
          },
        ],
        [
          import('./entities/activity.entity'),
          {
            Activity: {
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              priority: {
                required: false,
                enum: t['./common/constants/index'].Priority,
              },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/address.entity'),
          {
            Address: {
              street: { required: true, type: () => String },
              city: { required: true, type: () => String },
              state: { required: true, type: () => String },
              zip: { required: true, type: () => String },
              country: { required: true, type: () => String },
            },
          },
        ],
        [
          import('./entities/badge.entity'),
          {
            Badge: {
              name: { required: true, type: () => String },
              icon: { required: false, type: () => String },
              description: { required: true, type: () => String },
              issuer: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/billing-address.entity'),
          {
            BillingAddress: {
              address: {
                required: true,
                type: () => t['./entities/address.entity'].Address,
              },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/product.entity'),
          {
            Product: {
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              price: { required: true, type: () => Number },
              image: { required: false, type: () => String },
              category: { required: true, type: () => String },
              stock: { required: true, type: () => Number },
              rating: { required: false, type: () => Number },
              seller: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
              carts: { required: true, type: () => Object },
            },
          },
        ],
        [
          import('./entities/cart.entity'),
          {
            Cart: {
              quantity: { required: true, type: () => Number },
              totalPrice: { required: false, type: () => Number },
              status: {
                required: true,
                enum: t['./common/constants/index'].CartStatus,
              },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
              products: { required: true, type: () => Object },
            },
          },
        ],
        [
          import('./entities/reaction.entity'),
          {
            Reaction: {
              userId: { required: true, type: () => Number },
              targetId: { required: true, type: () => Object },
              type: {
                required: true,
                enum: t['./common/constants/index'].ReactionType,
              },
            },
          },
        ],
        [
          import('./entities/comment.entity'),
          {
            Comment: {
              id: { required: false, type: () => BigInt },
              targetId: { required: true, type: () => Object },
              parentId: { required: false, type: () => Object },
              content: { required: true, type: () => String },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/challenge.entity'),
          {
            Challenge: {
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              image: { required: false, type: () => String },
              points: { required: true, type: () => Number },
              creator: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/community.entity'),
          {
            Community: {
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              image: { required: false, type: () => String },
              type: {
                required: true,
                enum: t['./common/constants/index'].CommunityType,
              },
              rating: { required: false, type: () => Number },
              creator: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
              members: { required: true, type: () => Object },
            },
          },
        ],
        [
          import('./entities/community-user.entity'),
          {
            CommunityUser: {
              role: {
                required: false,
                enum: t['./common/constants/index'].CommunityRole,
              },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
              community: {
                required: true,
                type: () => t['./entities/community.entity'].Community,
              },
            },
          },
        ],
        [
          import('./entities/login-device.entity'),
          {
            LoginDevice: {
              name: { required: true, type: () => String },
              type: {
                required: true,
                enum: t['./common/constants/index'].DeviceType,
              },
              loginIp: { required: true, type: () => String },
              loginTime: { required: true, type: () => Date },
              loginLocation: { required: true, type: () => String },
              lastLogin: { required: true, type: () => Date },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/follower.entity'),
          {
            Follower: {
              follower: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/notification.entity'),
          {
            Notification: {
              title: { required: true, type: () => String },
              description: { required: true, type: () => String },
              type: {
                required: true,
                enum: t['./common/constants/index'].NotificationType,
              },
              priority: {
                required: false,
                enum: t['./common/constants/index'].Priority,
              },
              status: {
                required: false,
                enum: t['./common/constants/index'].NotificationStatus,
              },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/order.entity'),
          {
            Order: {
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
              totalPrice: { required: true, type: () => Number },
              status: {
                required: false,
                enum: t['./common/constants/index'].OrderStatus,
              },
              paymentMethod: {
                required: true,
                type: () => t['./entities/payment-method.entity'].PaymentMethod,
              },
              items: { required: true, type: () => Object },
              shippingAddress: {
                required: true,
                type: () =>
                  t['./entities/shipping-address.entity'].ShippingAddress,
              },
            },
          },
        ],
        [
          import('./entities/order-item.entity'),
          {
            OrderItem: {
              order: {
                required: true,
                type: () => t['./entities/order.entity'].Order,
              },
              product: {
                required: true,
                type: () => t['./entities/product.entity'].Product,
              },
              quantity: { required: true, type: () => Number },
              price: { required: true, type: () => Number },
            },
          },
        ],
        [
          import('./entities/payment.entity'),
          {
            Payment: {
              amount: { required: true, type: () => Number },
              currency: { required: true, type: () => String },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
              paymentMethod: {
                required: true,
                type: () => t['./entities/payment-method.entity'].PaymentMethod,
              },
            },
          },
        ],
        [
          import('./entities/payment-method.entity'),
          {
            PaymentMethod: {
              cardHolder: { required: true, type: () => String },
              cardNumber: { required: true, type: () => String },
              cvv: { required: true, type: () => String },
              serializedCardNumber: { required: true, type: () => String },
              expirationDate: { required: true, type: () => String },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/post.entity'),
          {
            Post: {
              slug: { required: false, type: () => String },
              title: { required: true, type: () => String },
              description: { required: false, type: () => String },
              content: { required: true, type: () => String },
              image: { required: false, type: () => String },
              author: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/reply.entity'),
          {
            Reply: {
              content: { required: true, type: () => String },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/shipping-address.entity'),
          {
            ShippingAddress: {
              address: {
                required: true,
                type: () => t['./entities/address.entity'].Address,
              },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
              orders: { required: true, type: () => Object },
            },
          },
        ],
        [
          import('./entities/social-account.entity'),
          {
            SocialAccount: {
              providerId: { required: true, type: () => String },
              provider: { required: true, type: () => String },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/token.entity'),
          {
            Token: {
              otp: { required: false, type: () => String },
              type: {
                required: true,
                enum: t['./common/constants/index'].TokenType,
              },
              count: { required: false, type: () => Number, default: 1 },
              numericOtp: { required: false, type: () => String },
              expiresAt: { required: false, type: () => Date },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/user-badge.entity'),
          {
            UserBadge: {
              badge: {
                required: true,
                type: () => t['./entities/badge.entity'].Badge,
              },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
              visible: { required: false, type: () => Boolean, default: true },
            },
          },
        ],
        [
          import('./entities/user-challenge.entity'),
          {
            UserChallenge: {
              challengeId: { required: true, type: () => String },
              completed: { required: true, type: () => Boolean },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./entities/user-login.entity'),
          {
            UserLogin: {
              lastLogin: { required: false, type: () => Date },
              lastLoginIp: { required: false, type: () => String },
              lastLoginLocation: { required: false, type: () => String },
              sessions: {
                required: true,
                type: () => t['./entities/login-device.entity'].LoginDevice,
              },
              user: {
                required: true,
                type: () => t['./entities/user.entity'].User,
              },
            },
          },
        ],
        [
          import('./activity/dto/activity-query.dto'),
          {
            GetActivityQueryDto: {
              name: { required: false, type: () => String },
              priority: {
                required: false,
                enum: t['./common/constants/index'].Priority,
              },
            },
            DeleteActivityQueryDto: {},
          },
        ],
        [
          import('./activity/dto/list-activity.dto'),
          {
            ListActivityDto: {
              id: { required: true, type: () => Number },
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              priority: {
                required: true,
                enum: t['./common/constants/index'].Priority,
              },
              createdAt: { required: true, type: () => Date },
              updatedAt: { required: true, type: () => Date },
            },
          },
        ],
        [import('./activity/dto/get-activity.dto'), { GetActivityDto: {} }],
        [
          import('./product/dto/create-product.dto'),
          {
            CreateProductDto: {
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              price: { required: true, type: () => Number, minimum: 1 },
              category: { required: true, type: () => String },
              stock: { required: true, type: () => Number, minimum: 0 },
            },
          },
        ],
        [import('./product/dto/update-product.dto'), { UpdateProductDto: {} }],
        [
          import('./product/dto/product-query.dto'),
          {
            ProductQueryDto: {
              name: { required: false, type: () => String },
              description: { required: false, type: () => String },
              price: { required: false, type: () => Number, minimum: 1 },
              quantity: { required: false, type: () => Number, minimum: 1 },
            },
          },
        ],
        [
          import('./product/dto/get-product.dto'),
          {
            GetProductDto: {
              id: { required: true, type: () => Number },
              rating: { required: true, type: () => Number },
              seller: { required: true, type: () => String },
              carts: { required: true, type: () => Number },
            },
          },
        ],
        [import('./product/dto/list-product.dto'), { ListProductDto: {} }],
        [
          import('./user/dto/create-user.dto'),
          {
            CreateUserDto: {
              firstName: { required: true, type: () => String },
              lastName: { required: true, type: () => String },
              username: { required: true, type: () => String },
              email: { required: true, type: () => String, format: 'email' },
              password: { required: true, type: () => String },
              phoneNo: {
                required: true,
                type: () => String,
                format: 'mobile-phone',
              },
            },
          },
        ],
        [
          import('./user/dto/get-user.dto'),
          {
            GetUserDto: {
              username: { required: true, type: () => String },
              firstName: { required: true, type: () => String },
              lastName: { required: true, type: () => String },
              picture: { required: true, type: () => String },
              role: {
                required: true,
                enum: t['./common/constants/index'].Role,
              },
              gender: {
                required: true,
                enum: t['./common/constants/index'].Gender,
              },
              joinedAt: { required: true, type: () => Date },
            },
          },
        ],
        [
          import('./user/dto/update-user.dto'),
          {
            UpdateUserDto: {
              dob: { required: true, type: () => Date },
              gender: {
                required: true,
                enum: t['./common/constants/index'].Gender,
              },
            },
          },
        ],
        [
          import('./user/dto/list-user.dto'),
          {
            ListUserDto: {
              username: { required: true, type: () => String },
              firstName: { required: true, type: () => String },
              lastName: { required: true, type: () => String },
              role: {
                required: true,
                enum: t['./common/constants/index'].Role,
              },
              gender: {
                required: true,
                enum: t['./common/constants/index'].Gender,
              },
            },
          },
        ],
        [
          import('./user/dto/user-query.dto'),
          {
            UserQueryDto: {
              role: {
                required: false,
                enum: t['./common/constants/index'].Role,
              },
              isVerified: { required: false, type: () => Boolean },
              gender: {
                required: false,
                enum: t['./common/constants/index'].Gender,
              },
              dateField: { required: false, type: () => String },
            },
          },
        ],
        [
          import('./profile/dto/get-profile.dto'),
          {
            GetProfileDto: {
              userId: { required: true, type: () => String },
              email: { required: true, type: () => String },
              phoneNo: { required: true, type: () => String },
              balance: { required: true, type: () => Number },
              isVerified: { required: true, type: () => Boolean },
              emailVerifiedAt: { required: true, type: () => Date },
              phoneNoVerifiedAt: { required: true, type: () => Date },
              challengeCount: { required: true, type: () => Number },
              followingCount: { required: true, type: () => Number },
              followerCount: { required: true, type: () => Number },
              badgeCount: { required: true, type: () => Number },
              updatedAt: { required: true, type: () => Date },
            },
          },
        ],
        [
          import('./profile/dto/address/create-address.dto'),
          {
            CreateAddressDto: {
              street: { required: true, type: () => String },
              city: { required: true, type: () => String },
              state: { required: true, type: () => String },
              zip: { required: true, type: () => String },
              country: { required: true, type: () => String },
            },
          },
        ],
        [
          import('./profile/dto/address/update-address.dto'),
          { UpdateAddressDto: {} },
        ],
        [
          import('./profile/dto/address/get-address.dto'),
          {
            GetAddressDto: {
              id: { required: true, type: () => Number },
              createdAt: { required: true, type: () => Date },
              updatedAt: { required: true, type: () => Date },
              address: {
                required: true,
                type: () => t['./entities/address.entity'].Address,
              },
            },
          },
        ],
        [
          import('./profile/dto/get-social-account.dto'),
          {
            GetSocialAccountDto: {
              providerId: { required: true, type: () => String },
              provider: { required: true, type: () => String },
            },
          },
        ],
        [
          import('./auth/dto/login.dto'),
          {
            LoginDto: {
              email: { required: true, type: () => String, format: 'email' },
              password: { required: true, type: () => String },
              deviceId: {
                required: false,
                type: () => Number,
                description:
                  'The device ID to be used to identify the device.\nThis is optional.\nIf not provided, the device ID will be generated.',
              },
            },
            LoginResponseDto: {
              userId: {
                required: true,
                type: () => String,
                description: 'The user ID.',
              },
              accessToken: {
                required: true,
                type: () => String,
                description:
                  'The access token to be used in the Authorization header for protected routes.\nExpires in 60 minutes.',
              },
              refreshToken: {
                required: true,
                type: () => String,
                description:
                  'The refresh token to be used to get a new access token.\nExpires in 7 days.',
              },
            },
          },
        ],
        [
          import('./auth/dto/refresh.dto'),
          {
            RefreshDto: {
              refreshToken: {
                required: true,
                type: () => String,
                description:
                  'The refresh token to be used to get a new access token.',
              },
            },
            RefreshResponseDto: {
              accessToken: {
                required: true,
                type: () => String,
                description:
                  'The new access token to be used in the Authorization header for protected routes.\nExpires in 60 minutes.',
              },
              expiresIn: {
                required: true,
                type: () => Number,
                description:
                  'The expiration time of the access token in seconds.\nThis is should be used by the client to determine when to refresh the token.',
              },
            },
          },
        ],
        [
          import('./auth/dto/logout.dto'),
          {
            LogoutDto: {
              id: { required: true, type: () => String },
              token: { required: true, type: () => String },
            },
          },
        ],
        [
          import('./auth/dto/password.dto'),
          {
            ResetPasswordDto: {
              otp: {
                required: true,
                type: () => String,
                pattern: '/^[0-9]{6}$/',
              },
            },
            ForgotPasswordDto: {},
            ForgotPasswordResponseDto: {
              message: { required: true, type: () => String },
              passwordResetCount: { required: true, type: () => Number },
            },
          },
        ],
        [
          import('./auth/dto/verify-email.dto'),
          { VerifyEmailDto: {}, ResendEmailDto: {} },
        ],
        [
          import('./payment/dto/methods/add-payment-method.dto'),
          {
            AddPaymentMethodDto: {
              cardNumber: {
                required: true,
                type: () => String,
                pattern: '/^[0-9]{16}$/',
              },
              cardHolder: {
                required: true,
                type: () => String,
                pattern: '/^[a-zA-Z ]+$/',
              },
              expirationDate: { required: true, type: () => String },
              cvv: {
                required: true,
                type: () => String,
                minimum: 100,
                maximum: 999,
              },
            },
          },
        ],
        [
          import('./payment/dto/methods/get-payment-method.dto'),
          {
            GetPaymentMethodDto: {
              id: { required: true, type: () => Number },
              cardName: { required: true, type: () => String },
              cardNumber: { required: true, type: () => String },
              expirationDate: { required: true, type: () => String },
              createdAt: { required: true, type: () => Date },
              updatedAt: { required: true, type: () => Date },
            },
          },
        ],
        [
          import('./payment/dto/methods/update-payment-method.dto'),
          { UpdatePaymentMethodDto: {} },
        ],
        [
          import('./payment/dto/payments/create-payment.dto'),
          {
            CreatePaymentDto: {
              amount: { required: true, type: () => Number, minimum: 1 },
              paymentMethodId: {
                required: true,
                type: () => Number,
                minimum: 1,
              },
              currency: { required: true, type: () => String },
              description: { required: true, type: () => String },
            },
          },
        ],
        [
          import('./payment/dto/payments/get-payment.dto'),
          { GetPaymentDto: {} },
        ],
        [
          import('./order/dto/create-order.dto'),
          {
            CreateOrderDto: {
              cartId: { required: true, type: () => Number, minimum: 1 },
            },
          },
        ],
        [import('./order/dto/update-order.dto'), { UpdateOrderDto: {} }],
        [import('./order/dto/get-order.dto'), { GetOrderDto: {} }],
        [import('./order/dto/list-order.dto'), { ListOrderDto: {} }],
        [
          import('./order/dto/order-query.dto'),
          { OrderQueryDto: { date: { required: true, type: () => Date } } },
        ],
        [
          import('./post/dto/post/list-post.dto'),
          {
            ListPostDto: {
              id: { required: true, type: () => Object },
              title: { required: true, type: () => String },
              slug: { required: true, type: () => String },
              description: { required: true, type: () => String },
              image: { required: true, type: () => String },
              author: { required: true, type: () => String },
              createdAt: { required: true, type: () => Date },
              updatedAt: { required: true, type: () => Date },
            },
          },
        ],
        [
          import('./post/dto/post/get-post.dto'),
          { GetPostDto: { content: { required: true, type: () => String } } },
        ],
        [
          import('./post/dto/post/create-post.dto'),
          {
            CreatePostDto: {
              title: {
                required: true,
                type: () => String,
                description: 'The title of the post',
              },
              content: {
                required: true,
                type: () => String,
                description: 'The content of the post',
              },
            },
          },
        ],
        [import('./post/dto/post/update-post.dto'), { UpdatePostDto: {} }],
        [
          import('./post/dto/post/post-query.dto'),
          {
            PostQueryDto: {
              author: { required: true, type: () => String },
              date: { required: true, type: () => Date },
            },
          },
        ],
        [
          import('./post/dto/comment/list-comment.dto'),
          {
            ListCommentDto: {
              targetId: { required: true, type: () => String },
              parentId: { required: true, type: () => String },
              reactionType: {
                required: true,
                enum: t['./common/constants/index'].ReactionType,
              },
              user: { required: true, type: () => String },
              content: { required: true, type: () => String },
              createdAt: { required: true, type: () => Date },
              updatedAt: { required: true, type: () => Date },
            },
          },
        ],
        [import('./post/dto/comment/get-comment.dto'), { GetCommentDto: {} }],
        [
          import('./post/dto/comment/create-comment.dto'),
          {
            CreateCommentDto: {
              parentId: { required: false, type: () => String },
              content: { required: true, type: () => String },
            },
          },
        ],
        [
          import('./post/dto/comment/update-comment.dto'),
          { UpdateCommentDto: {} },
        ],
        [
          import('./post/dto/comment/comment-query.dto'),
          {
            CommentQueryDto: { postId: { required: true, type: () => String } },
          },
        ],
        [
          import('./post/dto/reaction/list-reaction.dto'),
          { ListReactionDto: {} },
        ],
        [
          import('./post/dto/reaction/get-reaction.dto'),
          { GetReactionDto: {} },
        ],
        [
          import('./post/dto/reaction/create-reaction.dto'),
          {
            CreateReactionDto: {
              type: {
                required: true,
                enum: t['./common/constants/index'].ReactionType,
              },
            },
          },
        ],
        [
          import('./post/dto/reaction/update-reaction.dto'),
          {
            UpdateReactionDto: {
              id: { required: true, type: () => Number, minimum: 1 },
            },
          },
        ],
        [
          import('./post/dto/reaction/reaction-query.dto'),
          { ReactionQueryDto: {} },
        ],
        [import('./cart/dto/create-cart.dto'), { CreateCartDto: {} }],
        [import('./cart/dto/update-cart.dto'), { UpdateCartDto: {} }],
        [
          import('./cart/dto/cart-query.dto'),
          {
            CartQueryDto: {
              productId: { required: true, type: () => Number, minimum: 1 },
              userId: { required: true, type: () => Number, minimum: 1 },
              quantity: { required: true, type: () => Number, minimum: 1 },
              price: { required: true, type: () => Number, minimum: 1 },
              total: { required: true, type: () => Number, minimum: 1 },
            },
          },
        ],
        [
          import('./cart/dto/list-cart.dto'),
          {
            ListCartDto: {
              id: { required: true, type: () => String },
              name: { required: true, type: () => String },
              price: { required: true, type: () => Number },
              quantity: { required: true, type: () => Number },
              total: { required: true, type: () => Number },
              createdAt: { required: true, type: () => Date },
              updatedAt: { required: true, type: () => Date },
            },
          },
        ],
        [import('./cart/dto/get-cart.dto'), { GetCartDto: {} }],
        [
          import('./leaderboard/dto/create-leaderboard.dto'),
          { CreateLeaderboardDto: {} },
        ],
        [
          import('./leaderboard/dto/update-leaderboard.dto'),
          { UpdateLeaderboardDto: {} },
        ],
        [
          import('./badge/dto/create-badge.dto'),
          {
            CreateBadgeDto: {
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
            },
          },
        ],
        [import('./badge/dto/update-badge.dto'), { UpdateBadgeDto: {} }],
        [import('./badge/dto/badge-query.dto'), { BadgeQueryDto: {} }],
        [
          import('./badge/dto/get-badge.dto'),
          {
            GetBadgeDto: {
              id: { required: true, type: () => Number },
              icon: { required: true, type: () => String },
              issuerId: { required: true, type: () => Number },
            },
          },
        ],
        [import('./badge/dto/list-badge.dto'), { ListBadgeDto: {} }],
        [
          import('./community/dto/create-community.dto'),
          {
            CreateCommunityDto: {
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              type: {
                required: true,
                enum: t['./common/constants/index'].CommunityType,
              },
            },
          },
        ],
        [
          import('./community/dto/update-community.dto'),
          { UpdateCommunityDto: {} },
        ],
        [
          import('./community/dto/community-query.dto'),
          {
            CommunityQueryDto: {
              id: { required: false, type: () => Number, minimum: 1 },
              memberNumber: { required: false, type: () => Number, minimum: 1 },
            },
          },
        ],
        [
          import('./community/dto/list-community.dto'),
          { ListCommunityDto: {} },
        ],
        [
          import('./community/dto/get-community.dto'),
          {
            GetCommunityDto: {
              id: { required: true, type: () => String },
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              image: { required: true, type: () => String },
              createdAt: { required: true, type: () => Date },
              updatedAt: { required: true, type: () => Date },
            },
          },
        ],
        [
          import('./challenge/dto/create-challenge.dto'),
          {
            CreateChallengeDto: {
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              points: { required: true, type: () => Number, minimum: 1 },
            },
          },
        ],
        [
          import('./challenge/dto/update-challenge.dto'),
          { UpdateChallengeDto: {} },
        ],
        [
          import('./challenge/dto/challenge-query.dto'),
          { ChallengeQueryDto: {} },
        ],
        [
          import('./challenge/dto/get-challenge.dto'),
          {
            GetChallengeDto: {
              name: { required: true, type: () => String },
              description: { required: true, type: () => String },
              image: { required: true, type: () => String },
              points: { required: true, type: () => Number },
              creator: { required: true, type: () => String },
              createdAt: { required: true, type: () => Date },
              updatedAt: { required: true, type: () => Date },
            },
          },
        ],
        [
          import('./challenge/dto/list-challenge.dto'),
          { ListChallengeDto: {} },
        ],
        [
          import('./notification/dto/get-notification.dto'),
          { GetNotificationDto: {} },
        ],
        [
          import('./notification/dto/notification-query.dto'),
          { GetNotificationQueryDto: {}, DeleteNotificationQueryDto: {} },
        ],
        [
          import('./notification/dto/list-notification.dto'),
          { ListNotificationDto: {} },
        ],
      ],
      controllers: [
        [
          import('./app.controller'),
          {
            AppController: {
              getApi: { type: Object },
              getStatus: { type: String },
            },
          },
        ],
        [
          import('./health/health.controller'),
          {
            HealthController: {
              check: { type: Object },
              checkResponse: { type: Object },
              checkDb: { type: Object },
              checkMem: { type: Object },
              checkStorage: { type: Object },
            },
          },
        ],
        [
          import('./activity/activity.controller'),
          {
            ActivityController: {
              findAll: { type: [Object] },
              findOne: { type: t['./entities/activity.entity'].Activity },
              remove: {},
              removeAll: {},
            },
          },
        ],
        [
          import('./product/product.controller'),
          {
            ProductController: {
              create: { type: t['./entities/product.entity'].Product },
              update: { type: t['./entities/product.entity'].Product },
              updatePicture: {
                type: t['./common/dto/file-upload.dto'].FileUploadResponseDto,
              },
              removePostImage: {},
              findAll: { type: [t['./entities/product.entity'].Product] },
              findOne: { type: t['./entities/product.entity'].Product },
              remove: {},
              removeAll: {},
            },
          },
        ],
        [
          import('./auth/auth.controller'),
          {
            AuthController: {
              googleAuth: {},
              googleAuthRedirect: { type: Object },
              facebookAuth: {},
              login: { type: t['./auth/dto/login.dto'].LoginResponseDto },
              logout: {},
              register: {
                type: t['./profile/dto/get-profile.dto'].GetProfileDto,
              },
              refresh: { type: t['./auth/dto/refresh.dto'].RefreshResponseDto },
              verifyEmail: {},
              resendEmail: {},
              forgotPassword: {
                type: t['./auth/dto/password.dto'].ForgotPasswordResponseDto,
              },
              resetPassword: {
                type: t['./auth/dto/login.dto'].LoginResponseDto,
              },
            },
          },
        ],
        [
          import('./user/user.controller'),
          {
            UserController: {
              updateProfile: { type: t['./user/dto/get-user.dto'].GetUserDto },
              remove: {},
              findAll: { type: [Object] },
              findOne: { type: t['./user/dto/get-user.dto'].GetUserDto },
            },
          },
        ],
        [
          import('./payment/payment.controller'),
          {
            PaymentController: {
              create: { type: t['./entities/payment.entity'].Payment },
              findAll: { type: [t['./entities/payment.entity'].Payment] },
              findOne: { type: t['./entities/payment.entity'].Payment },
              remove: {},
            },
          },
        ],
        [
          import('./order/order.controller'),
          {
            OrderController: {
              create: { type: t['./entities/order.entity'].Order },
            },
          },
        ],
        [
          import('./post/post.controller'),
          {
            PostController: {
              create: { type: t['./post/dto/post/get-post.dto'].GetPostDto },
              findAll: {
                type: [t['./post/dto/post/list-post.dto'].ListPostDto],
              },
              findOne: { type: t['./post/dto/post/get-post.dto'].GetPostDto },
              update: { type: t['./post/dto/post/get-post.dto'].GetPostDto },
              remove: {},
              findBySlug: {
                type: t['./post/dto/post/get-post.dto'].GetPostDto,
              },
              updatePicture: {
                type: t['./common/dto/file-upload.dto'].FileUploadResponseDto,
              },
              removePostImage: {},
              comment: {
                type: t['./post/dto/comment/get-comment.dto'].GetCommentDto,
              },
              getComments: {
                type: [t['./post/dto/comment/list-comment.dto'].ListCommentDto],
              },
              removeComment: {},
              react: {
                type: t['./post/dto/reaction/get-reaction.dto'].GetReactionDto,
              },
              getReactions: {
                type: [t['./entities/reaction.entity'].Reaction],
              },
              removeReaction: {},
            },
          },
        ],
        [
          import('./cart/cart.controller'),
          {
            CartController: {
              create: { type: t['./entities/cart.entity'].Cart },
              update: { type: t['./entities/cart.entity'].Cart },
              findAll: { type: [t['./entities/cart.entity'].Cart] },
              findOne: { type: t['./entities/cart.entity'].Cart },
              remove: {},
              removeAll: {},
            },
          },
        ],
        [
          import('./leaderboard/leaderboard.controller'),
          {
            LeaderboardController: {
              create: { type: String },
              findAll: { type: String },
              findOne: { type: String },
              update: { type: String },
              remove: { type: String },
            },
          },
        ],
        [
          import('./badge/badge.controller'),
          {
            BadgeController: {
              findAssignable: { type: [t['./entities/badge.entity'].Badge] },
              create: { type: t['./entities/badge.entity'].Badge },
              update: { type: t['./entities/badge.entity'].Badge },
              findOne: { type: t['./entities/badge.entity'].Badge },
              findAll: { type: [t['./entities/badge.entity'].Badge] },
              updatePicture: {
                type: t['./common/dto/file-upload.dto'].FileUploadResponseDto,
              },
              removePostImage: {},
              remove: {},
              assign: {},
              unassign: {},
              removeAll: {},
            },
          },
        ],
        [
          import('./community/community.controller'),
          {
            CommunityController: {
              create: { type: t['./entities/community.entity'].Community },
              findAll: { type: [t['./entities/community.entity'].Community] },
              findOne: { type: t['./entities/community.entity'].Community },
              update: { type: t['./entities/community.entity'].Community },
              remove: {},
              removeAll: {},
              updatePicture: {
                type: t['./common/dto/file-upload.dto'].FileUploadResponseDto,
              },
              removePostImage: {},
              join: { type: t['./entities/community.entity'].Community },
              leave: {},
              getMembers: { type: [t['./entities/user.entity'].User] },
              getMember: { type: t['./entities/user.entity'].User },
            },
          },
        ],
        [
          import('./challenge/challenge.controller'),
          {
            ChallengeController: {
              create: { type: t['./entities/challenge.entity'].Challenge },
              update: { type: t['./entities/challenge.entity'].Challenge },
              findOne: { type: t['./entities/challenge.entity'].Challenge },
              findAll: { type: [t['./entities/challenge.entity'].Challenge] },
              remove: {},
              removeAll: {},
            },
          },
        ],
        [
          import('./profile/profile.controller'),
          {
            ProfileController: {
              getProfile: {},
              updatePicture: {
                type: t['./common/dto/file-upload.dto'].FileUploadResponseDto,
              },
              removePicture: {},
              getPosts: {
                type: [t['./post/dto/post/list-post.dto'].ListPostDto],
              },
              getFollowing: { type: [Object] },
              getFollowers: { type: [Object] },
              followUser: { type: Object },
              unfollowUser: {},
              getBadges: { type: [Object] },
              addPaymentMethod: {
                type: t['./entities/payment-method.entity'].PaymentMethod,
              },
              getPaymentMethods: {
                type: [t['./entities/payment-method.entity'].PaymentMethod],
              },
              getPaymentMethod: {
                type: t['./entities/payment-method.entity'].PaymentMethod,
              },
              removePaymentMethod: {},
              getCommunities: {},
              getChallenges: {},
              getSocialAccounts: {},
              updatePaymentMethod: {
                type: t['./entities/payment-method.entity'].PaymentMethod,
              },
              getInvoices: { type: [t['./entities/payment.entity'].Payment] },
              getShippingAddress: {},
              addShippingAddress: {
                type: t['./entities/shipping-address.entity'].ShippingAddress,
              },
              updateShippingAddress: {},
              removeShippingAddress: {},
              getBillingAddress: { type: Object },
              updateBillingAddress: { type: Object },
              removeBillingAddress: {},
            },
          },
        ],
      ],
    },
  };
};
