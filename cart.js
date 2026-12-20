import {derived,writable} from 'svelte/store';
export function basket(){
  const quantity=writable(0);
  const cents=derived(quantity,n=>n*350);
  return {quantity:{subscribe:quantity.subscribe},cents,
    add:()=>quantity.update(n=>n+1),remove:()=>quantity.update(n=>Math.max(0,n-1))};
}
