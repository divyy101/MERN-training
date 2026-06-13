function getData(dataID,getNextData){
    setTimeout(()=>{
        console.log("DataId:"+ dataID)
        if(getNextData){getNextData()

        }
    },5000);

}
let promise = new Promise((resolve, reject) => {
   
    if (success) {
        resolve(result);
    } else {
        reject(error);
    }
});
getData(1)
promise.then(() => {
   
}).catch((err) => {
    
});