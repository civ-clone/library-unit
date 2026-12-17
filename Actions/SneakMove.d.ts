import { RuleRegistry } from '@civ-clone/core-rule/RuleRegistry';
import Action from '@civ-clone/core-unit/Action';
import { Move } from '../Actions';
import { ITransport } from '@civ-clone/core-unit-transport/Transport';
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
export declare class SneakMove extends Action {
  private _enemy;
  private _step;
  constructor(
    from: Tile,
    to: Tile,
    unit: Unit,
    enemy: Player,
    ruleRegistry?: RuleRegistry,
    transport?: ITransport | null
  );
  enemy(): Player;
  perform(): boolean;
  /** The ordinary move, or landing, this one stands for. */
  step(): Move;
}
export default SneakMove;
