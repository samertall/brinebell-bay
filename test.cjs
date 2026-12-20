const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const script = fs.readFileSync(require('node:path').join(__dirname, 'index.html'), 'utf8').split('<script>')[1].split('// Browser UI')[0];
vm.runInNewContext(script + `
function solve(l) {
  const queue = [fresh(l)], seen = new Set();
  for (let i=0; i<queue.length; i++) {
    const s = queue[i], key = s.pos+'/'+s.cargo.join('');
    if (seen.has(key)) continue;
    seen.add(key);
    if (complete(s)) return s;
    for (let d=0; d<4; d++) {
      const n = advance(l,s,d);
      if (n) queue.push(n);
    }
  }
}
for (const l of levels) {
  const s = solve(l);
  assert.ok(s, l.name+' must be solvable');
  assert.ok(s.moves<=l.budget);
  assert.equal(s.cargo.filter(v=>v===2).length,l.jobs.length);
  assert.equal(advance(l,s,0),null);
  console.log(l.name+': '+s.moves+'/'+l.budget+' turns');
}
const l=levels[0], s=fresh(l);
assert.equal(advance(l,s,3),null);
assert.equal(advance(l,s,9),null);
const n=advance(l,s,2);
assert.equal(n.moves,1);
assert.equal(s.moves,0);
assert.equal(n.pos,P(0,4));
const pickup=advance(l,n,2);
assert.equal(pickup.cargo[1],1);
assert.equal(n.cargo[1],0);
console.log('All navigation and cargo tests passed.');
`,{console,assert});
