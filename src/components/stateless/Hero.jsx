import React from 'react';
import { moveFrom, reachableTiles, tilesFromHiddenWord } from '../../helpers/heroPath.js';
import { playSfx } from '../../audio/sfx.js';

const SPRITE = 48;
const WALK_MS = 240;
const JUMP_MS = 380;
const JUMP_HEIGHT = 26;

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const Hero = React.createClass({
  getInitialState() {
    return { x: 0, y: 0, facing: 1, frame: 0, ready: false };
  },
  componentDidMount() {
    this.tile = 0;
    this.dir = 1;
    this.mode = 'idle';
    this.progress = 0;
    this.target = 0;
    this.pauseUntil = 0;
    this.hurtUntil = 0;
    this.walkClock = 0;
    this.lastTs = 0;
    this.reduced = prefersReducedMotion();
    this.raf = requestAnimationFrame(this.tick);
  },
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
  },
  componentWillReceiveProps(nextProps) {
    if (nextProps.lives < this.props.lives) {
      this.hurtUntil = performance.now() + 420;
    }
  },
  letterBoxes() {
    const layer = this.layer;
    if (!layer || !layer.parentNode) return [];
    const root = layer.parentNode.getBoundingClientRect();
    return Array.prototype.map.call(layer.parentNode.querySelectorAll('.letter'), function (el) {
      const box = el.getBoundingClientRect();
      return {
        x: box.left - root.left + box.width / 2,
        y: box.top - root.top
      };
    });
  },
  poseAt(boxes, tile, lift, frame, facing) {
    const box = boxes[tile];
    if (!box) return;
    this.setState({
      x: box.x - SPRITE / 2,
      y: box.y - SPRITE + 6 - lift,
      facing: facing,
      frame: frame,
      ready: true
    });
  },
  startMove(move, boxes, ts) {
    this.mode = move.kind;
    this.target = move.to;
    this.progress = 0;
    this.duration = move.kind === 'jump' ? JUMP_MS : WALK_MS;
    this.walkClock = ts;
    if (move.kind === 'jump') playSfx('jump');
    this.poseAt(boxes, this.tile, 0, move.kind === 'jump' ? 5 : 1, this.dir);
  },
  chooseMove(tiles, boxes, ts) {
    const reachable = reachableTiles(tiles, this.tile);
    if (reachable.length <= 1) {
      this.mode = 'idle';
      this.poseAt(boxes, this.tile, 0, 0, this.dir);
      return;
    }
    let move = moveFrom(tiles, this.tile, this.dir);
    if (move.kind === 'block') {
      this.dir = -this.dir;
      this.pauseUntil = ts + 140;
      move = moveFrom(tiles, this.tile, this.dir);
    }
    if (move.kind === 'block') {
      this.mode = 'idle';
      this.poseAt(boxes, this.tile, 0, 0, this.dir);
      return;
    }
    this.startMove(move, boxes, ts);
  },
  tick(ts) {
    const dt = this.lastTs ? Math.min(34, ts - this.lastTs) : 16;
    this.lastTs = ts;
    const boxes = this.letterBoxes();
    const tiles = tilesFromHiddenWord(this.props.hiddenWord);
    if (boxes.length === tiles.length && tiles[this.tile]) {
      if (this.reduced) {
        this.poseAt(boxes, this.tile, 0, 0, 1);
      } else if (ts < this.hurtUntil) {
        this.poseAt(boxes, this.tile, 0, 6, this.dir);
      } else if (this.mode === 'walk' || this.mode === 'jump') {
        this.progress += dt / this.duration;
        const from = boxes[this.tile];
        const to = boxes[this.target];
        const t = Math.min(1, this.progress);
        const lift = this.mode === 'jump' ? Math.sin(Math.PI * t) * JUMP_HEIGHT : 0;
        const walkFrame = 1 + (Math.floor((ts - this.walkClock) / 90) % 4);
        if (from && to) {
          this.setState({
            x: from.x + (to.x - from.x) * t - SPRITE / 2,
            y: from.y - SPRITE + 6 - lift,
            facing: this.dir,
            frame: this.mode === 'jump' ? 5 : walkFrame,
            ready: true
          });
        }
        if (this.progress >= 1) {
          this.tile = this.target;
          this.mode = 'idle';
        }
      } else if (ts >= this.pauseUntil) {
        this.chooseMove(tiles, boxes, ts);
      } else {
        this.poseAt(boxes, this.tile, 0, 0, this.dir);
      }
    }
    this.raf = requestAnimationFrame(this.tick);
  },
  render() {
    const style = {
      transform: 'translate3d(' + this.state.x + 'px,' + this.state.y + 'px,0) scaleX(' + this.state.facing + ')',
      backgroundPosition: (-this.state.frame * SPRITE) + 'px 0',
      opacity: this.state.ready ? 1 : 0
    };
    return (
      <div className="hero-layer" aria-hidden="true" ref={(node) => { this.layer = node; }}>
        <div className="hero" style={style} />
      </div>
    );
  }
});

export default Hero;
