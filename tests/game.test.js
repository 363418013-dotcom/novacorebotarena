import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';

test('initial position has 20 legal moves', () => {
  const game = new Chess();
  assert.equal(game.moves().length, 20);
});

test('rejects an illegal move', () => {
  const game = new Chess();
  assert.throws(() => game.move({ from: 'e2', to: 'e5' }));
  assert.equal(game.fen(), new Chess().fen());
});

test('supports castling when path is clear', () => {
  const game = new Chess();
  for (const san of ['e4','e5','Nf3','Nc6','Bc4','Nf6']) game.move(san);
  assert.ok(game.moves().includes('O-O'));
});

test('supports en passant', () => {
  const game = new Chess();
  for (const san of ['e4','a6','e5','d5']) game.move(san);
  assert.ok(game.moves({ square: 'e5' }).includes('exd6'));
});

test('supports promotion', () => {
  const game = new Chess('8/P7/8/8/8/8/7k/7K w - - 0 1');
  const promoted = game.move({ from: 'a7', to: 'a8', promotion: 'q' });
  assert.equal(promoted.promotion, 'q');
  assert.equal(game.get('a8').type, 'q');
});

test('detects checkmate', () => {
  const game = new Chess();
  for (const san of ['f3','e5','g4','Qh4#']) game.move(san);
  assert.equal(game.isCheckmate(), true);
});
