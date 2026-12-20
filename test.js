import {basket} from './cart.js';
import {get} from 'svelte/store';
import assert from 'node:assert/strict';
const a=basket(),b=basket();
a.add();a.add();b.remove();
assert.equal(get(a.cents),700);
assert.equal(get(b.quantity),0);
