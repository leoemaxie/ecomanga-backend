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
exports.FileService = void 0;
const common_1 = require("@nestjs/common");
const cloudinary_1 = require("cloudinary");
const config_1 = require("@nestjs/config");
const postgresql_1 = require("@mikro-orm/postgresql");
let FileService = class FileService {
    configService;
    em;
    constructor(configService, em) {
        this.configService = configService;
        this.em = em;
        cloudinary_1.v2.config({
            cloud_name: this.configService.get('CLOUDINARY_CLOUD_NAME'),
            api_key: this.configService.get('CLOUDINARY_API_KEY'),
            api_secret: this.configService.get('CLOUDINARY_API_SECRET'),
        });
    }
    async upload(entity, id, field, file, transformation) {
        const result = await new Promise((resolve, reject) => {
            cloudinary_1.v2.uploader
                .upload_stream({
                folder: entity.name.toLowerCase(),
                public_id: `${id}-${String(field)}`,
                resource_type: 'auto',
                overwrite: true,
                transformation: transformation || {
                    width: 400,
                    height: 400,
                    crop: 'fill',
                },
            }, (error, result) => {
                if (error)
                    return reject(error);
                resolve(result);
            })
                .end(file.buffer);
        });
        this.em.assign(entity, { [field]: result.secure_url });
        await this.em.flush();
        return { url: result.secure_url };
    }
    async remove(entity, id, field) {
        await new Promise((resolve, reject) => {
            cloudinary_1.v2.uploader.destroy(`${entity.name.toLowerCase()}/${id}-${String(field)}`, (error, result) => {
                if (error)
                    return reject(error);
                resolve(result);
            });
        });
        this.em.assign(entity, { [field]: null });
        await this.em.flush();
    }
};
exports.FileService = FileService;
exports.FileService = FileService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        postgresql_1.EntityManager])
], FileService);
//# sourceMappingURL=files.service.js.map