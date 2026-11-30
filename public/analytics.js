'use strict';
(function(root){
 const dimensions={year:0,region:1,fuel:2,model:3};
 function selectRows(rows,f){return rows.filter(r=>Object.entries(dimensions).every(([key,col])=>{const choice=key==='model'&&f.models?.length?f.models:f[key];return Array.isArray(choice)?(!choice.length||choice.some(v=>String(v)===String(r[col]))):(!choice||String(choice)===String(r[col]));}));}
 function compare(rows,filters,dimension){const col=dimensions[dimension];if(col===undefined)throw Error('Unknown comparison dimension');const selected=selectRows(rows,filters),scope=selectRows(rows,{...filters,[dimension]:[],...(dimension==='model'?{models:[]}: {})}),denominator=totals(scope).sales;const names=[...new Set(selected.map(r=>r[col]))].sort((a,b)=>typeof a==='number'?a-b:String(a).localeCompare(String(b)));return names.map(name=>{const subset=selected.filter(r=>r[col]===name),t=totals(subset);return {name,...t,share:denominator?t.sales/denominator:0};});}
 function totals(rows){return rows.reduce((a,r)=>({sales:a.sales+r[4],revenue:a.revenue+r[5],records:a.records+r[6]}),{sales:0,revenue:0,records:0});}
 function group(rows,col){const m=new Map();for(const r of rows)m.set(r[col],(m.get(r[col])||0)+r[4]);return [...m].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0])));}
 const api={selectRows,totals,group,compare,dimensions};if(typeof module!=='undefined')module.exports=api;else root.Analytics=api;
})(globalThis);
