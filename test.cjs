const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const fields = {};
const document = {
  createElement: () => ({style: {}}),
  getElementById(id) {
    const defaults = {window:40, amount:100, cut:75, ticket:'invoice missing'};
    return fields[id] ??= {value: defaults[id] ?? '', append(){}, replaceChildren(){}};
  }
};
const script = fs.readFileSync('index.html', 'utf8').split('<script>')[1].split('</script>')[0];
const context = vm.createContext({document, URLSearchParams, URL});
vm.runInContext(script, context);
for(const [id, value] of Object.entries({make:"A & B",model:"Truck",year:"2022"}))
  document.getElementById(id).value=value;
context.remote = (url,handle) => {
  assert.equal(new URL(url).searchParams.get('make'),'A & B');
  assert.throws(() => handle({}), /valid response/);
  handle({results:[{NHTSACampaignNumber:"Sample-1",Remedy:"Inspect"}]});
  assert.match(fields.out.textContent,/Sample-1\nInspect/);
};
fields.load.onclick();
