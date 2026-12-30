'use strict';
const examples = [
  ['00:12:04','01:08','The last climb','One more bend.','I thought the trail ended here. Then I spotted the sign for the summit.','14%'],
  ['00:32:18','01:12','Above the clouds','Worth the climb.','For the last hour all I could see was fog. Then the clouds dropped below us.','49%'],
  ['00:51:42','01:05','The way home','A new route.','We missed the turn back to camp. That’s how we found the waterfall.','79%']
];
const options = document.querySelectorAll('[data-cut]');
function selectClip(i){
  const [start,length,title,caption,quote,offset] = examples[i];
  options.forEach((button,n)=>button.setAttribute('aria-pressed',String(i===n)));
  for (const [key,value] of Object.entries({start,length,title,caption,quote})){
    document.querySelectorAll('[data-field="'+key+'"]').forEach(el=>{el.textContent=value});
  }
  document.querySelector('.wave').style.setProperty('--offset',offset);
  document.querySelector('.still').dataset.scene=String(i);
}
options.forEach((element,i)=>element.addEventListener('click',()=>selectClip(i)));
const emailLink=document.querySelector('[data-email]');
if(emailLink){
  const topic=document.querySelector('#topic');
  const base=emailLink.getAttribute('href');
  const update=()=>{emailLink.href=base+'?subject='+encodeURIComponent('ClipVoltage — '+topic.value)};
  topic.addEventListener('change',update);
  update();
}
