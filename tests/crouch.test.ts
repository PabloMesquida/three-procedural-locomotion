import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { defaultConfig, REFERENCE_LEG_LENGTH } from '../src/index.ts';
import { createWorld, DEG, simulate } from './helpers/sim.ts';

describe('agacharse', () => {
  it('quieto: baja las caderas lo configurado, escalona los pies con un par de pasos, y se levanta a la pose inicial', () => {
    const world = createWorld();
    const { human } = world;
    const { feet } = human.locomotion;
    // El personaje mira hacia −Z: cuánto está el pie izquierdo por delante del derecho.
    const leftAhead = (): number => feet.right.planted.z - feet.left.planted.z;
    simulate(world, 0.5);
    const standing = human.locomotion.pelvis.offset;
    const down = simulate(world, 2.5, [[0.5, (h) => { h.targetCrouch = 1; }]], { start: 0.5 });
    assert.ok(down.liftoffs.length > 0 && down.liftoffs.length <= 3, `pasos al agacharse quieto: ${down.liftoffs}`);
    assert.ok(down.slip < 1e-6 && down.stanceIK < 0.001, `slip ${down.slip}, IK ${down.stanceIK}`);
    assert.equal(human.gaitMode, 'idle');
    assert.ok(Math.abs(human.crouch - 1) < 1e-9);
    const stagger = leftAhead();
    assert.ok(Math.abs(stagger - defaultConfig.crouchStagger) < 0.1, `pies escalonados ${(stagger * 100).toFixed(1)} cm`);
    const drop = human.locomotion.pelvis.offset - standing;
    assert.ok(Math.abs(drop + defaultConfig.crouchDepth) < 0.03, `bajó ${(drop * 100).toFixed(1)} cm`);
    const up = simulate(world, 3, [[3, (h) => { h.targetCrouch = 0; }]], { start: 3 });
    assert.ok(up.liftoffs.length > 0 && up.liftoffs.length <= 3, `pasos al levantarse: ${up.liftoffs}`);
    assert.equal(human.gaitMode, 'idle');
    assert.ok(Math.abs(leftAhead()) < 0.05, `pies sin juntar: ${(leftAhead() * 100).toFixed(1)} cm`);
    assert.ok(Math.abs(human.locomotion.pelvis.offset - standing) < 0.002, 'no volvió a la altura inicial');
  });

  it('caminando y girando agachado: velocidad limitada y marcha limpia', () => {
    const world = createWorld();
    const r = simulate(world, 8, [[0, (h) => { h.targetCrouch = 1; }], [1, (h) => { h.targetSpeed = 2; }], [4, (h) => { h.targetHeading = 90 * DEG; }], [6, (h) => { h.targetSpeed = 0; }]]);
    assert.ok(r.maxSpeed <= defaultConfig.crouchMaxSpeed + 1e-9, `velocidad ${r.maxSpeed}`);
    assert.ok(r.slip < 1e-6 && r.stanceIK < 0.001 && r.alternates, r.liftoffs);
    assert.ok(r.hipDrop > -(defaultConfig.crouchDepth / REFERENCE_LEG_LENGTH) - 0.12, `caderas ${r.hipDrop.toFixed(3)} × pierna`);
    assert.equal(world.human.gaitMode, 'idle');
  });
});
