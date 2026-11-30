'use strict';
(function(root){
 function selectRows(rows,f){return rows.filter(r=>(!f.year||r[0]===Number(f.year))&&(!f.region||r[1]===f.region)&&(!f.fuel||r[2]===f.fuel)&&(f.models?.length?f.models.includes(r[3]):(!f.model||r[3]===f.model)));}
 function totals(rows){return rows.reduce((a,r)=>({sales:a.sales+r[4],revenue:a.revenue+r[5],records:a.records+r[6]}),{sales:0,revenue:0,records:0});}
 function group(rows,col){const m=new Map();for(const r of rows)m.set(r[col],(m.get(r[col])||0)+r[4]);return [...m].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(String(b[0])));}
 const api={selectRows,totals,group};if(typeof module!=='undefined')module.exports=api;else root.Analytics=api;
})(globalThis);
