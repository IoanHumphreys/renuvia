// Tests for correcting how long a finished workout took (Edit Time on a workout in History): js/fitness/data.js.
// The length isn't stored, it's end minus start, so the week's totals follow. Run: `npm run test:logic`.
process.env.TZ = 'Europe/London';
const D = await import('../js/fitness/data.js');
const P = await import('../js/fitness/parts.js').catch(() => null); // (parts.js draws screens too: only used if it loads here)

let pass = 0, fail = 0;
const ok = (label, cond, extra = '') => { if (cond) pass++; else { fail++; console.log('FAIL', label, extra); } };
const eq = (label, got, want) => ok(label, JSON.stringify(got) === JSON.stringify(want), `got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);

/* ---------- what was typed ---------- */
eq('1 h 04 min is 64 minutes', D.lengthMins('1', '04'), 64);
eq('minutes alone', D.lengthMins('', '64'), 64);
eq('hours alone', D.lengthMins('2', ''), 120);
eq('numbers work as well as text', D.lengthMins(1, 4), 64);
eq('one minute is the least', D.lengthMins('', '1'), 1);
eq('nothing typed: refused', D.lengthMins('', ''), null);
eq('zero: refused', D.lengthMins('0', '0'), null);
eq('under a minute: refused', D.lengthMins('', '0.4'), null);
eq('minus numbers: refused', [D.lengthMins('-1', '90'), D.lengthMins('1', '-5')], [null, null]);
eq('not a number: refused', D.lengthMins('1', 'abc'), null);
eq('a whole day is the most', [D.lengthMins('24', ''), D.lengthMins('24', '1')], [1440, null]);

/* ---------- a workout left running: 1 h 20 min, really 1 h 04 min ---------- */
const start = new Date(2026, 11, 14, 18, 0).getTime(); // Monday 14 December 2026, 6pm
const push = { id: 'w1', name: 'Push day', rid: 'p', start, end: start + 80 * 60000, ex: [{ x: 'dbbench', sets: [{ kg: 30, r: 8, d: true }, { kg: 30, r: 7, d: true }] }] };
const other = { id: 'w2', name: 'Legs', rid: 'l', start: start + 864e5, end: start + 864e5 + 45 * 60000, ex: [] };
const s = { fitness: { workouts: [push, other], routines: [], custom: [] } };
const before = D.workoutStats(push, s);
eq('before: 80 minutes', before.mins, 80);
eq('saved', D.setWorkoutMins(push, 64), true);
const after = D.workoutStats(push, s);
eq('after: 64 minutes', after.mins, 64);
eq('the start (its day) stays', push.start, start);
eq('the end is start + 64 minutes', push.end, start + 64 * 60000);
eq('sets and weight lifted untouched', [after.sets, after.volume], [before.sets, before.volume]);
eq('the other workout untouched', D.workoutStats(other, s).mins, 45);
eq('the week adds up to the corrected time', D.weekWorkouts(s, new Date(2026, 11, 14).getTime()).reduce((a, w) => a + D.workoutStats(w, s).mins, 0), 109);
if (P?.weekData) eq('This week shows it', P.weekData(s, start + 2 * 864e5).mins, 109);

/* ---------- refused ---------- */
eq('under a minute: refused, nothing changes', [D.setWorkoutMins(push, 0), push.end], [false, start + 64 * 60000]);
eq('not whole minutes: refused', D.setWorkoutMins(push, 64.5), false);
eq('over a day: refused', D.setWorkoutMins(push, 1441), false);
eq('a workout still going has no time to edit', D.setWorkoutMins({ start, ex: [] }, 30), false);
eq('no workout: refused', D.setWorkoutMins(undefined, 30), false);

console.log(`workout: ${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
