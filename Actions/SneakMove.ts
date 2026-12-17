import {
  RuleRegistry,
  instance as ruleRegistryInstance,
} from '@civ-clone/core-rule/RuleRegistry';
import Action from '@civ-clone/core-unit/Action';
import { Disembark, Move } from '../Actions';
import { ITransport } from '@civ-clone/core-unit-transport/Transport';
import Moved from '@civ-clone/core-unit/Rules/Moved';
import Player from '@civ-clone/core-player/Player';
import Tile from '@civ-clone/core-world/Tile';
import Unit from '@civ-clone/core-unit/Unit';

/**
 * A move onto `enemy`'s land that breaks a treaty with it.
 *
 * Not a `Move`: whatever takes any `Move` it's offered (following a route, a
 * computer player's step) would break the treaty without meaning to. It costs
 * what a `Move` onto the same tile would, and is otherwise the step it stands
 * for (`step`): a ship takes its cargo, and a unit aboard `transport` lands, as
 * with a `Disembark`, which ends its turn.
 */
export class SneakMove extends Action {
  private _enemy: Player;
  private _step: Move;

  constructor(
    from: Tile,
    to: Tile,
    unit: Unit,
    enemy: Player,
    ruleRegistry: RuleRegistry = ruleRegistryInstance,
    transport: ITransport | null = null
  ) {
    super(from, to, unit, ruleRegistry);

    this._enemy = enemy;
    this._step =
      transport === null
        ? new Move(from, to, unit, ruleRegistry)
        : new Disembark(from, to, unit, transport, ruleRegistry);

    this.addKey('enemy');
  }

  enemy(): Player {
    return this._enemy;
  }

  perform(): boolean {
    if (!this._step.validate()) {
      return false;
    }

    this.unit().setTile(this.to());
    this.ruleRegistry().process(Moved, this.unit(), this as Action);

    if (this._step instanceof Disembark) {
      this.unit().moves().set(0);
    }

    return true;
  }

  /** The ordinary move, or landing, this one stands for. */
  step(): Move {
    return this._step;
  }
}

export default SneakMove;
