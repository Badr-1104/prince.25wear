// Optional offline checks. Run with node test_order.cjs. No network requests.
const assert = require('node:assert/strict');
const order = require('./dist/order.js');
const test = {customer:'Test Équipe',phone:'06 00 00 00 00',province:'Alger',
  town:'Alger Centre',address:'2 rue A & B #5',delivery:'home'};
const shop = {brand:'prince.25wear', colors:[{fr:'Vert forêt',ar:'أخضر'},{fr:'Beige',ar:'بيج'}],
  product:{fr:'Hoodie Atlas',ar:'هودي أطلس'},price:4900};
const products = [{color:0,qty:2,size:'M'},{color:1,qty:1,size:'XL'}];
for (const phone of ['+213 600000000','٠٦٠٠٠٠٠٠٠٠','0600-000-000','00213600000000']){
  assert.equal(order.validate({...test,phone}).clean.phone,'0600000000');
}
for (const phone of ['12345','00213990000000','0000000000','0Z00000000']){
  assert.equal(order.validate({...test,phone}).field,'phone');
}
for (const field of ['customer','town','province','address','phone']){
  assert.equal(order.validate({...test,[field]:'  '}).field,field);
}
assert.equal(order.units(products),3);
const destination='https://wa.me/213600000000';
for (const lang of ['fr','ar']) for(const delivery of ['home','office']){
  const person=order.validate({...test,delivery, customer: lang==='ar'?'اسم تجريبي':test.customer}).clean;
  const text=order.message(shop,products,person,lang);
  const url=new URL(order.link(destination,text));
  assert.equal(url.origin+url.pathname,destination);
  assert.equal(url.searchParams.get('text'),text);
  assert.equal(url.hash,'');
  for(const piece of [person.address,person.town,person.customer,person.phone,shop.colors[0][lang],
    shop.colors[1][lang],'XL','14\u202f700',delivery==='office'?(lang==='ar'?'مكتب الاستلام':'Bureau de retrait'):(lang==='ar'?'العنوان':'Adresse')])
    assert.ok(text.includes(piece),piece);
}
assert.equal(order.link('','preview'),'');
assert.equal(order.link('https://wa.me/invalid','preview'),'');
console.log('Order, validation, total and WhatsApp encoding tests passed.');
