import { Attack, Defence } from '@civ-clone/core-unit/Yields';
import { Fortifiable } from '../Types';
import { Game } from '@civ-clone/core-game';
import Generator from '@civ-clone/core-world-generator/Generator';
import Player from '@civ-clone/core-player/Player';
import SneakAttack from '../Actions/SneakAttack';
import Terrain from '@civ-clone/core-terrain/Terrain';
import World from '@civ-clone/core-world/World';
import { expect } from 'chai';

describe('SneakAttack', (): void => {
  it('should roll with the generator it is given, as Attack does', async (): Promise<void> => {
    class Plain extends Generator {
      constructor() {
        super(1, 2);
      }
      generate(): Promise<Terrain[]> {
        return Promise.resolve([new Terrain(), new Terrain()]);
      }
    }
    class Spearman extends Fortifiable {
      attack(): Attack {
        return new Attack(1);
      }
      defence(): Defence {
        return new Defence(1);
      }
    }

    const game = new Game(),
      world = new World(new Plain(), game.rules, game.landMasses);

    await world.build();

    const [player, rival] = [0, 1].map(() => new Player(game.rules)),
      unit = new Spearman(null, player, world.get(0, 0), game.rules);
    let rolled = 0;

    game.units.register(
      unit,
      new Spearman(null, rival, world.get(1, 0), game.rules)
    );
    unit.moves().set(1);

    new SneakAttack(
      world.get(0, 0),
      world.get(1, 0),
      unit,
      rival,
      game.rules,
      game.units,
      () => {
        rolled++;

        return 0.5;
      }
    ).perform();

    expect(rolled).above(0);
  });
});
