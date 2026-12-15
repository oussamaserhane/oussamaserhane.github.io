type MarkdownNode={
  type?:string;
  value?:string;
  children?:MarkdownNode[];
  data?:{hName?:string};
};

function splitText(value:string){
  const pattern=/(\+\+[^+\n]+\+\+|==[^=\n]+==)/g;
  const nodes:MarkdownNode[]=[];
  let cursor=0;
  for(const match of value.matchAll(pattern)){
    const index=match.index??0;
    if(index>cursor) nodes.push({type:'text',value:value.slice(cursor,index)});
    const token=match[0];
    if(token.startsWith('++')){
      nodes.push({type:'emphasis',data:{hName:'u'},children:[{type:'text',value:token.slice(2,-2)}]});
    }else{
      nodes.push({type:'emphasis',data:{hName:'mark'},children:[{type:'text',value:token.slice(2,-2)}]});
    }
    cursor=index+token.length;
  }
  if(cursor<value.length) nodes.push({type:'text',value:value.slice(cursor)});
  return nodes.length?nodes:[{type:'text',value}];
}

export function remarkCustomFormatting(){
  return (tree:any)=>{
    const root=tree as MarkdownNode;
    const walk=(node:MarkdownNode)=>{
      if(!node.children) return;
      const next:MarkdownNode[]=[];
      for(const child of node.children){
        if(child.type==='text'&&typeof child.value==='string'&&(child.value.includes('++')||child.value.includes('=='))){
          next.push(...splitText(child.value));
        }else{
          walk(child);
          next.push(child);
        }
      }
      node.children=next;
    };
    walk(root);
  };
}
