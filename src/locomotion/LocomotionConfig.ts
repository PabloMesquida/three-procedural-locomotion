/**
 * Parameters of the locomotion. They can be changed without touching the implementation.
 * (Fields will be added as the phases progress: turning, running…)
 */
import type { ArmConfig } from '../body/ArmController.ts';
import type { PelvisConfig } from '../body/PelvisController.ts';
import type { TorsoConfig } from '../body/TorsoController.ts';
import type { TouchConfig } from '../body/TouchController.ts';

export interface LocomotionConfig extends PelvisConfig, TorsoConfig, ArmConfig, TouchConfig {
  /**
   * Normal walking speed (m/s): the cruise speed when navigating on foot, at which it takes `stepFrequency`
   * steps per second. It can walk faster, up to `runStartSpeed`.
   */
  walkSpeed: number;
  /**
   * Maximum speed (m/s): a full run, with the `run*` parameters. Between `jogSpeed` and this, jogging gradually
   * turns into running.
   */
  runSpeed: number;
  /**
   * Speed up to which it jogs (m/s): from `runStartSpeed` walking turns into jogging (the `jog*` parameters,
   * where the `run*` ones have a jogging version); above it, into a full run, reached at `runSpeed`. A jog is
   * about 2.5–3 m/s; a run, 4–6 m/s. If it is not below runSpeed, it only jogs.
   */
  jogSpeed: number;
  /**
   * Speed at which the transition to running begins (m/s). A person starts running at about 2 m/s (Froude
   * number v²/(g·leg) ≈ 0.5); below that they walk, even at a brisk pace.
   */
  runStartSpeed: number;
  /** Speed range (m/s) above runStartSpeed over which walking gradually turns into running. */
  runTransition: number;
  /** Acceleration when starting to move (m/s²). */
  acceleration: number;
  /** Deceleration when braking (m/s²). */
  deceleration: number;
  /**
   * Smoothing of speed changes (s): the time over which acceleration or braking ramps up to its maximum and
   * back to zero (S-curve). 0 = constant rate, no smoothing.
   */
  speedEasing: number;

  /**
   * Steps per second (counting both feet) at `walkSpeed`. When walking, cadence grows with the square root of
   * speed (as in motion capture); step length provides the rest.
   */
  stepFrequency: number;
  /** Steps per second at near-zero speed (when starting, stopping or repositioning the feet). */
  minStepFrequency: number;
  /** Maximum step length (m): if more were needed, the step frequency increases instead. */
  stepLength: number;
  /**
   * Lateral distance between the feet (m). `null` = 80 % of the rig's hip width (distance between the
   * thighs), as in walking.
   */
  stepWidth: number | null;
  /** Maximum foot height during the swing (m). */
  stepHeight: number;

  /** Fraction of the cycle each foot spends on the ground when walking (> 0.5: double support). */
  dutyFactor: number;
  /**
   * Walking: fraction of the normal lead at which the foot lands (0–1). With 1, the stance is centred on the
   * neutral position; with less, further back: the trailing leg extends with the heel raised before lifting
   * off and the leading foot lands closer, as in motion capture. It applies in full when the heel lifts 45°
   * or more at toe-off (`heelLiftAngle`); with less, the stance moves towards centred (with flat feet the
   * trailing leg cannot extend as far).
   */
  walkLandingLead: number;

  /** Jogging: steps per second at jogSpeed (a jog, 160–175 steps per minute). */
  jogStepFrequency: number;
  /** Jogging: maximum step length (m). */
  jogStepLength: number;
  /** Jogging: fraction of the cycle with the foot on the ground (< 0.5: flight phase, short when jogging). */
  jogDutyFactor: number;
  /** Jogging: foot height in the air (m). */
  jogStepHeight: number;
  /** Jogging: forward lean of the torso (degrees; more upright than running). */
  jogLean: number;
  /** Jogging: maximum arm swing (degrees; relaxed arms, less than running). */
  jogArmSwing: number;

  /** Running: steps per second at runSpeed (a run, 175–200 steps per minute). */
  runStepFrequency: number;
  /** Running: maximum step length (m). */
  runStepLength: number;
  /** Running: fraction of the cycle with the foot on the ground (< 0.5: flight phase, longer than jogging). */
  runDutyFactor: number;
  /** Running: foot height in the air (m; the heel rises towards the buttocks). */
  runStepHeight: number;
  /** Running: heel angle at toe-off (degrees). */
  runHeelLiftAngle: number;
  /** Running: toe angle at landing (degrees; small = midfoot strike). */
  runHeelStrikeAngle: number;
  /** Running: how much the hips drop on average (m). */
  runCrouch: number;
  /** Running: amplitude of the vertical bounce of the hips (m). */
  runBounce: number;
  /**
   * Running: fraction of the normal lead at which the foot lands (0–1). When walking the foot lands half a
   * stance ahead of the hip; when running, closer to the body (and it lifts off further back, pushing).
   */
  runLandingLead: number;
  /** Running: forward lean of the torso (degrees). */
  runLean: number;
  /** Forward lean of the torso when standing and walking (degrees; jogging it changes to `jogLean`, and running to `runLean`). */
  walkLean: number;
  /**
   * How far the ankle sits behind the hip in the neutral foot position (m): when standing, the weight falls
   * on the middle of the foot, ahead of the ankle. It is not taken from the model's rest pose, which may have
   * the feet forward or back.
   */
  ankleBack: number;
  /** Standing still: arm angle away from the vertical (degrees; arms hang lower than when walking). */
  idleArmAbduction: number;
  /** Standing still: elbow bend (degrees). */
  idleElbowBend: number;
  /**
   * Standing still: upper arm angle in front of the vertical (degrees; negative = back). A little back, with
   * the elbow a little bent, the hand stays beside the thigh instead of in front of it.
   */
  idleArmForward: number;
  /** Running: arm angle away from the vertical (degrees). */
  runArmAbduction: number;
  /** Running: elbow bend (degrees). */
  runElbowBend: number;
  /** Running: maximum arm swing (degrees; vigorous: the hand reaches the chest in front, and goes well back). */
  runArmSwing: number;
  /** Running: extra elbow bend when the arm swings forward (degrees). */
  runElbowSwingBend: number;
  /**
   * Running: internal rotation of the upper arm (degrees): with the elbows bent, the forearms point in towards
   * the body's midline, more so when the arm swings forward (with it back, a fifth). 0 = they swing straight
   * forward and back.
   */
  runArmInward: number;

  /**
   * Crouching: how much the hips drop (m). Where the feet have to climb (stairs, a high stone) they drop less, up to
   * half of it, so the legs have room to step up.
   */
  crouchDepth: number;
  /** Crouching: how far the hips move back to keep balance (m). */
  crouchHipBack: number;
  /** Crouching: forward tilt of the pelvis (degrees). */
  crouchPelvisTilt: number;
  /**
   * Crouching: additional forward lean of the torso (degrees), spread between the lower spine and the chest so the
   * back rounds; the neck straightens part of it back.
   */
  crouchLean: number;
  /** Crouching: how much lower it looks (degrees). */
  crouchGaze: number;
  /** Crouching: how far the knees open outwards (degrees, about the vertical). */
  crouchKneeOut: number;
  /** Crouching: how much wider apart the feet go (m, between both). */
  crouchStepWidth: number;
  /** Crouching: how far the toes turn outwards (degrees, each foot). */
  crouchToeOut: number;
  /**
   * Crouching: stopped, one foot ahead of the other (m, between both; positive = the left one ahead, negative = the
   * right one), the back one on its toes. Crouching where it stands, it takes a couple of steps to place them (and to
   * bring them together again when it stands up).
   */
  crouchStagger: number;
  /** Crouching: how far the heel of the back foot rises (degrees, with the whole `crouchStagger`). */
  crouchHeelLift: number;
  /** Crouching: additional elbow bend (degrees). */
  crouchElbowBend: number;
  /** Crouching: how far forward the arms move (degrees). */
  crouchArmForward: number;
  /** Crouching: how far the arms open out to the sides (degrees), for balance. */
  crouchArmSpread: number;
  /**
   * Crouching: arm swing at `crouchMaxSpeed`, as a fraction of `armSwing` (the swing at `walkSpeed`): crouched it
   * goes slower, and with the swing of walking upright at that speed the arms would hardly move. 0: they don't swing.
   */
  crouchArmSwing: number;
  /** Crouching: maximum speed (m/s). */
  crouchMaxSpeed: number;
  /** How fast it crouches or stands up (fraction of a full crouch per second). */
  crouchRate: number;

  /**
   * Narrow paths (a beam, the top of a wall, a rail): if the ground at the level of the body drops on both
   * sides within less than this width, it walks balancing: one foot in front of the other along the middle of
   * the path, slowly, with the arms out and looking down (m; 0 = never). Detected from the geometry.
   */
  narrowWidth: number;
  /** Narrow path: lateral distance between the feet when walking (m; when standing, they don't overlap). */
  narrowStepWidth: number;
  /** Narrow path: maximum speed (m/s). */
  narrowMaxSpeed: number;
  /** Narrow path: arm angle away from the vertical (degrees; 90 = horizontal). */
  narrowArmAbduction: number;
  /** Narrow path: elbow bend (degrees). */
  narrowElbowBend: number;
  /** Narrow path: upper arm angle in front of the vertical (degrees). */
  narrowArmForward: number;
  /** Narrow path: forward/backward arm swing (degrees). */
  narrowArmSwing: number;
  /**
   * Narrow path: balance corrections, raising one arm and lowering the other, slowly and irregularly (degrees,
   * maximum).
   */
  narrowArmTilt: number;
  /**
   * Narrow path, with a hand resting on something (a railing, a wall; see touching surfaces): how far the other
   * arm goes back to its normal pose, and stops correcting (0 = it stays out, 1 = all the way).
   */
  narrowTouchRelax: number;
  /** Narrow path: how much the head looks down at the path (degrees). */
  narrowGaze: number;
  /** How fast it starts or stops balancing (fraction of the full change per second). */
  narrowRate: number;

  /**
   * Ledges (a cornice on a cliff, the ledge of a building): if the ground at the level of the body has a wall on
   * one side and a drop deeper than `maxStepDown` on the other within less than this width, it goes along it
   * sideways with its back against the wall: it opens one foot, takes the weight onto it and brings the other one
   * up to it (m; 0 = never). Detected from the geometry.
   */
  ledgeWidth: number;
  /** Ledge: distance between the ankles when it brings the feet together (m; standing, the same). */
  ledgeStepWidth: number;
  /** Ledge: maximum speed (m/s). */
  ledgeMaxSpeed: number;
  /** Ledge: extra bend of the knees (degrees). */
  ledgeKneeBend: number;
  /** Ledge: arm angle away from the vertical (degrees). */
  ledgeArmAbduction: number;
  /** Ledge: upper arm angle in front of the vertical (degrees; negative = behind, towards the wall). */
  ledgeArmForward: number;
  /** Ledge: elbow bend (degrees). */
  ledgeElbowBend: number;
  /** Ledge: how much the head turns towards where it is going (degrees). */
  ledgeGaze: number;
  /** How fast it turns its back to the wall or turns back to walk (fraction of the full change per second). */
  ledgeRate: number;

  /** Gravity (m/s²). */
  gravity: number;
  /**
   * Jump: vertical speed at takeoff (m/s) of the reference jump (`jump()` without an intent); the others go from 0.2 to
   * 1.25 times its effort (see `computeJumpProfile`).
   */
  jumpSpeed: number;
  /**
   * Jump: how far the hips sink while preparing (m), in the reference jump: less in a smaller one, more in a bigger
   * one. The duration of the preparation follows from this and the take-off speed: the hips go down from rest and up
   * again, taking off exactly at that speed.
   */
  jumpCrouch: number;
  /**
   * Jump: heel raise at the end of the preparation (pushing off with the toes, degrees), in the reference jump (less in
   * a smaller one).
   */
  jumpToeOff: number;
  /**
   * Jump: how much the feet tuck up in the air (m), in the reference jump (in proportion to the flight);
   * at most half a leg length, whatever this says.
   */
  jumpTuck: number;
  /**
   * Jump: time before touching the ground in which the legs extend towards the landing (s), in the reference jump (in
   * proportion to the flight).
   */
  jumpLandingPrep: number;
  /** Landing: hip drop for each m/s of falling speed (m per m/s). */
  landingAbsorb: number;
  /** Landing: maximum hip drop (m); at most 0.35 leg lengths (a deep squat), whatever this says. */
  maxLandingDip: number;
  /**
   * Landing: duration of the cushioning (s), falling at `jumpSpeed` (longer the harder it lands);
   * wanting to move on (moveTo, a speed), at most 0.7 s.
   */
  landingTime: number;
  /**
   * Fraction of the cycle, at the end of the stance, in which the heel rises (LIFT; at most 30 % of the
   * stance). It starts before the other foot lands, as in real walking.
   */
  liftFraction: number;
  /** Fraction of the cycle, at the start of the stance, in which the foot settles flat (PLANT). */
  plantFraction: number;
  /** Maximum heel angle at toe-off, pivoting on the toes (degrees). */
  heelLiftAngle: number;
  /** Angle of the raised toes at heel strike (degrees). */
  heelStrikeAngle: number;
  /**
   * Natural variation (0 = every step identical; 1 = that of a person): cadence, trunk lean, gaze and the
   * swing of each arm change slightly and slowly, differently for each character (according to its `seed`); and
   * no two jumps are the same (and with both feet, left and right aren't a mirror).
   */
  variation: number;
  /** Knee bend when standing (degrees; if the model has its knees more bent at rest, the rest bend). */
  standKneeBend: number;
  /**
   * Bend of the supporting knee at landing and mid-stance, walking at `walkSpeed` (degrees). It grows with
   * speed (from `standKneeBend` when still), as in motion capture: at a brisk pace the knees cushion more and
   * the hips rise and fall less.
   */
  stanceKneeBend: number;
  /**
   * Extra knee bend when taking the weight after landing (cushioning), walking at `walkSpeed` (degrees; grows
   * with speed).
   */
  loadingKneeBend: number;

  /**
   * Distance to the neutral position below which a foot counts as repositioned (m). More is allowed forwards
   * and backwards: a foot slightly ahead when stopping is not corrected with another step.
   */
  idleStepThreshold: number;
  /** Orientation difference below which a foot counts as repositioned (degrees). */
  idleTurnThreshold: number;

  /** Maximum turning speed (degrees/s). */
  turnSpeed: number;
  /** Maximum angular acceleration (degrees/s²). */
  turnAcceleration: number;
  /**
   * Maximum lateral acceleration in curves (m/s²): the faster it goes, the slower it turns (ω ≤ a / v), like
   * a runner who cannot turn sharply at full speed.
   */
  maxLateralAcceleration: number;
  /**
   * Maximum turn of a foot between two of its steps (degrees): turning faster takes more steps per second.
   */
  maxTurnPerStep: number;
  /**
   * How much it slows down to turn (0–1): fraction of the speed it loses with a 180° turn left to go. The
   * smaller the remaining turn, the less it slows (none up to 20°), and it regains speed as it completes the
   * turn: large changes of direction happen in a tighter curve.
   */
  turnSlowdown: number;

  /** Fraction (0–1) of the way to the centre of support that the body shifts sideways. */
  lateralShift: number;
  /** How fast the body shifts sideways (rad/s of the damped spring). */
  lateralShiftResponse: number;

  // ---------- Avanzado: márgenes y sondas (m) ----------
  /** Minimum clearance between the toes and the terrain during the swing (m). */
  toeClearance: number;
  /** Maximum extra swing height to clear obstacles (m). */
  maxExtraStepHeight: number;
  /** Highest step it climbs (m): a higher riser is a wall, and the character stops in front of it. */
  maxStepUp: number;
  /** Deepest step it goes down (m): from a deeper drop it doesn't step down, it stops at the edge. */
  maxStepDown: number;
  /**
   * Steepest slope it walks on (degrees): ground that rises or falls without steps (a ramp, the face of a rock) more
   * steeply than this is like a wall: moveTo goes round it and, walking towards it, the character stops at its foot
   * (or at its top). On gentler slopes it goes slower and with shorter steps, as on stairs. 90 = no limit.
   */
  maxSlope: number;
  /**
   * Widest gap it steps across (m; 0 = none): a drop deeper than `maxStepDown` with ground it can step on again on
   * the other side, no farther than this along the way it goes; also a dip it could step down into, more than 10 % of
   * `stepLength` below the ground on both sides (a crevice between two rocks, a trench). It doesn't stop at it: if it
   * has to, it puts the foot just before the edge, and crosses it with a long step. From a wider one it stops at the
   * edge, as from a drop.
   */
  maxGapStep: number;
  /**
   * Widest gap it jumps across (m; 0 = none): one wider than `maxGapStep` and no wider than this along the way it
   * goes. Walking or running, without stopping, from one foot to the other (from the stance foot nearest the edge,
   * landing on the other one); standing still at its edge, with both feet. From a wider one it stops at the edge.
   */
  maxGapJump: number;
  /**
   * Widest gap it jumps across running (m): at jogSpeed or faster it reaches this one, in between from `maxGapJump`
   * (walking or standing) in proportion to the speed; so one wider than `maxGapJump` it only jumps with a run-up (and
   * moveTo only goes across it with `run`). Below `maxGapJump`, the same as it.
   */
  maxGapJumpRun: number;
  /**
   * Height above the root from which the ground under the body is searched (m). A block of ground taller than
   * this is still a wall (see `GroundDetector.castDown`).
   */
  groundProbeHeight: number;
  /** Depth below the root down to which the ground is searched when walking (m). */
  groundProbeDepth: number;
  /** Height above the target ankle from which the ground under each foot is searched (m). */
  footProbeHeight: number;
  /** Depth below the target ankle down to which the ground under each foot is searched (m). */
  footProbeDepth: number;
  /**
   * Minimum height difference of the ground under the toes relative to the heel plane for the foot to tilt
   * (m).
   */
  footProbeTolerance: number;
  /** Distance ahead of the knee of the point it bends towards (IK pole) (m). Only at creation. */
  kneePoleDistance: number;
}

export const defaultLocomotionConfig: LocomotionConfig = {
  walkSpeed: 1.4,
  runSpeed: 5.0,
  jogSpeed: 3.0,
  runStartSpeed: 1.7,
  runTransition: 0.6,
  acceleration: 1.5,
  deceleration: 2.5,
  speedEasing: 0.35,

  stepFrequency: 1.9,
  minStepFrequency: 1.4,
  stepLength: 0.8,
  stepWidth: null,
  stepHeight: 0.045,

  dutyFactor: 0.61,
  walkLandingLead: 0.8,

  jogStepFrequency: 2.9,
  jogStepLength: 1.2,
  jogDutyFactor: 0.35,
  jogStepHeight: 0.15,
  jogLean: 10,
  jogArmSwing: 25,
  runStepFrequency: 3.2,
  runStepLength: 1.7,
  runDutyFactor: 0.28,
  runStepHeight: 0.3,
  runHeelLiftAngle: 45,
  runHeelStrikeAngle: 2,
  runCrouch: 0.08,
  runBounce: 0.03,
  runLandingLead: 0.6,
  runLean: 14,
  walkLean: 0,
  ankleBack: 0.03,
  idleArmAbduction: 10,
  idleElbowBend: 14,
  idleArmForward: -4,
  runArmAbduction: 9,
  runElbowBend: 100,
  runArmSwing: 40,
  runElbowSwingBend: 10,
  runArmInward: 30,

  crouchDepth: 0.32,
  crouchHipBack: 0.1,
  crouchPelvisTilt: 15,
  crouchLean: 28,
  crouchGaze: 12,
  crouchKneeOut: 18,
  crouchStepWidth: 0.08,
  crouchToeOut: 15,
  crouchStagger: 0.35,
  crouchHeelLift: 40,
  crouchElbowBend: 25,
  crouchArmForward: 18,
  crouchArmSpread: 22,
  crouchArmSwing: 1,
  crouchMaxSpeed: 0.8,
  crouchRate: 1.8,

  narrowWidth: 0.3,
  narrowStepWidth: 0.03,
  narrowMaxSpeed: 0.6,
  narrowArmAbduction: 50,
  narrowElbowBend: 15,
  narrowArmForward: 5,
  narrowArmSwing: 3,
  narrowArmTilt: 10,
  narrowTouchRelax: 0.85,
  narrowGaze: 20,
  narrowRate: 2,

  ledgeWidth: 0.45,
  ledgeStepWidth: 0.15,
  ledgeMaxSpeed: 0.35,
  ledgeKneeBend: 15,
  ledgeArmAbduction: 14,
  ledgeArmForward: -12,
  ledgeElbowBend: 12,
  ledgeGaze: 30,
  ledgeRate: 1.5,

  gravity: 9.81,
  jumpSpeed: 3.2,
  jumpCrouch: 0.12,
  jumpToeOff: 30,
  jumpTuck: 0.22,
  jumpLandingPrep: 0.22,
  landingAbsorb: 0.05,
  maxLandingDip: 0.25,
  landingTime: 0.45,
  liftFraction: 0.22,
  plantFraction: 0.08,
  heelLiftAngle: 55,
  heelStrikeAngle: 20,
  variation: 1,
  standKneeBend: 5,
  stanceKneeBend: 12,
  loadingKneeBend: 14,

  idleStepThreshold: 0.03,
  idleTurnThreshold: 8,

  turnSpeed: 60,
  turnAcceleration: 240,
  maxLateralAcceleration: 3.2,
  maxTurnPerStep: 60,
  turnSlowdown: 0.45,

  lateralShift: 0.25,
  lateralShiftResponse: 20,

  toeClearance: 0.02,
  maxExtraStepHeight: 0.3,
  maxStepUp: 0.35,
  maxStepDown: 0.35,
  maxSlope: 35,
  maxGapStep: 0.5,
  maxGapJump: 1,
  maxGapJumpRun: 1.5,
  groundProbeHeight: 1.5,
  groundProbeDepth: 2.5,
  footProbeHeight: 0.5,
  footProbeDepth: 0.6,
  footProbeTolerance: 0.002,
  kneePoleDistance: 0.6,

  pelvisRotation: 5,
  pelvisObliquity: 4,
  pelvisTilt: 3,
  pelvisTiltSwing: 2,
  pelvisFrequency: 2.5,
  pelvisDamping: 0.7,

  spineCounterRotation: 0.6,
  chestCounterRotation: 0.6,
  chestRollShare: 0.35,
  leanPerAcceleration: 4,
  maxLean: 6,
  headStabilization: 0.8,
  headTurnLead: 0.6,
  maxHeadTurn: 45,
  chestTurnLead: 0.3,
  maxChestTurn: 20,
  maxTurnLean: 8,
  trunkFrequency: 4,
  trunkDamping: 0.6,
  trunkInertia: 0.5,
  shoulderTilt: 0.5,
  headInertia: 1.6,

  armAbduction: 6,
  armForward: 0,
  elbowBend: 22,
  armSwing: 15,
  elbowSwingBend: 12,
  armSwingFrequency: 3.5,
  armSwingDamping: 0.7,
  armInertia: 2,
  shoulderSwing: 0.25,
  shoulderDrop: 3,
  shoulderForward: 0,
  forearmFrequency: 3,
  handFrequency: 4,
  fingerCurl: 1,
  fingerFrequency: 3.5,

  touchReachTime: 0.75,
  touchReleaseTime: 0.65,
  touchHoldTime: 0.25,
  touchMaxReach: 0.82,
  touchCooldown: 0.3,
  touchCurveRadius: 0,
};
