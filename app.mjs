export const title = 'Arabic–English NLP Explorer';
export const sample = {text:'الخدمة ممتازة وسريعة. The support team is helpful.',documents:[{id:'support-ar',text:'فريق الدعم يقدم خدمة ممتازة وسريعة للعملاء.'},{id:'support-en',text:'The support team provides helpful customer service.'}]};
export function normalize(text){return text.normalize('NFKC').toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();}
const tokenize=t=>normalize(t).match(/[\p{L}\p{N}]+/gu)||[];
const positive=new Set(['ممتاز','ممتازة','جيد','جيدة','رائع','رائعة','سريعة','سريع','helpful','excellent','good','great','fast']);
const negative=new Set(['سيئ','سيئة','بطيء','بطيئة','مشكلة','bad','poor','slow','terrible']);
const negations=new Set(['not','no','never','ليس','ليست','غير','لا']);
export function run(input){
  if(!input||typeof input.text!=='string'||!input.text.trim()||input.text.length>20000)throw new Error('text must be nonempty and at most 20000 characters.');
  const words=tokenize(input.text),matches=[];
  words.forEach((token,i)=>{let polarity=positive.has(token)?1:negative.has(token)?-1:0;if(!polarity)return;const negated=words.slice(Math.max(0,i-2),i).some(t=>negations.has(t));if(negated)polarity*=-1;matches.push({token,polarity,negated});});
  const score=matches.reduce((sum,m)=>sum+m.polarity,0);
  const arabic=(input.text.match(/\p{Script=Arabic}/gu)||[]).length,latin=(input.text.match(/\p{Script=Latin}/gu)||[]).length;
  const language=arabic&&latin?'mixed Arabic/Latin script':arabic?'Arabic script':latin?'Latin script':'undetermined';
  const documents=input.documents??[];
  if(!Array.isArray(documents)||documents.length>100)throw new Error('documents must be an array of at most 100 items.');
  const ids=new Set(),q=new Set(words);
  const results=documents.map(d=>{if(!d||typeof d.id!=='string'||!d.id.trim()||ids.has(d.id)||typeof d.text!=='string'||d.text.length>20000)throw new Error('Documents need unique ids and text of at most 20000 characters.');ids.add(d.id);const terms=new Set(tokenize(d.text));const overlap=[...q].filter(t=>terms.has(t));const union=new Set([...q,...terms]).size;return {id:d.id,score:union?Number((overlap.length/union).toFixed(4)):0,matchedTokens:overlap,excerpt:d.text};}).filter(d=>d.score>0).sort((a,b)=>b.score-a.score).slice(0,5);
  return {mode:'Unicode normalization, small sentiment lexicon, and lexical search; no trained LLM',normalized:normalize(input.text),language,sentiment:{label:score>0?'positive':score<0?'negative':'neutral or unknown',score,evidence:matches},retrieval:results,limitations:['No translation or cross-language semantic retrieval.','Dialect, sarcasm, morphology, and complex negation are not reliably handled.','Script detection does not identify a specific language.']};
}
