"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20250404184519 = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20250404184519 extends migrations_1.Migration {
    async up() {
        this.addSql(`select 1`);
    }
    async down() {
        this.addSql(`select 1`);
    }
}
exports.Migration20250404184519 = Migration20250404184519;
//# sourceMappingURL=Migration20250404184519.js.map