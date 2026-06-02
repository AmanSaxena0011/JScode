// Str = abhdsavhcdbbcd


dup = (str)=>{
    let map = new Map();
    let newarr =[];
    
    for(let c of str){
        map.set(c, ( map.get(c) || 0 ) + 1);
    }
    console.log(map);

    for (let [k,v] of map){
        if(v>1){
            console.log(k,v); 
            map.delete(k);
        }  
        newarr.push(k); 
    }
     console.log('---' );
        console.log(map);
        
         console.log('-new array--' );
        console.log(newarr);
    
}

dup("abcdabcdefghabb");