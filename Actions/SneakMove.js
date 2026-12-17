"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SneakMove = void 0;
const RuleRegistry_1 = require("@civ-clone/core-rule/RuleRegistry");
const Action_1 = require("@civ-clone/core-unit/Action");
const Actions_1 = require("../Actions");
const Moved_1 = require("@civ-clone/core-unit/Rules/Moved");
/**
 * A move onto `enemy`'s land that breaks a treaty with it.
 *
 * Not a `Move`: whatever takes any `Move` it's offered (following a route, a
 * computer player's step) would break the treaty without meaning to. It costs
 * what a `Move` onto the same tile would, and is otherwise the step it stands
 * for (`step`): a ship takes its cargo, and a unit aboard `transport` lands, as
 * with a `Disembark`, which ends its turn.
 */
class SneakMove extends Action_1.default {
    constructor(from, to, unit, enemy, ruleRegistry = RuleRegistry_1.instance, transport = null) {
        super(from, to, unit, ruleRegistry);
        this._enemy = enemy;
        this._step =
            transport === null
                ? new Actions_1.Move(from, to, unit, ruleRegistry)
                : new Actions_1.Disembark(from, to, unit, transport, ruleRegistry);
        this.addKey('enemy');
    }
    enemy() {
        return this._enemy;
    }
    perform() {
        if (!this._step.validate()) {
            return false;
        }
        this.unit().setTile(this.to());
        this.ruleRegistry().process(Moved_1.default, this.unit(), this);
        if (this._step instanceof Actions_1.Disembark) {
            this.unit().moves().set(0);
        }
        return true;
    }
    /** The ordinary move, or landing, this one stands for. */
    step() {
        return this._step;
    }
}
exports.SneakMove = SneakMove;
exports.default = SneakMove;
//# sourceMappingURL=SneakMove.js.map