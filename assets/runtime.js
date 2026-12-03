(function(){
  const registry=Object.create(null), cache=Object.create(null);
  window.__register=(id,factory)=>{registry[id]=factory};
  window.__require=function(id,from){
    if(id==='react')return window.React;
    if(id==='react-dom'||id==='react-dom/client')return window.ReactDOM;
    let target=id;
    if(id.startsWith('.')){
      const pieces=from.slice(1).split('/');pieces.pop();
      for(const part of id.split('/')){if(part==='.'||part==='')continue; if(part==='..')pieces.pop();else pieces.push(part);}
      target='/'+pieces.join('/');
    }
    if(!registry[target])throw new Error('Module not found: '+target+' (from '+from+')');
    if(!cache[target]){
      const module={exports:{}};cache[target]=module;
      registry[target]((name)=>window.__require(name,target),module,module.exports);
    }
    return cache[target].exports;
  }
})();
