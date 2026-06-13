//call backs
function getData(dataID,getNextData){
    setTimeout(()=>{
        console.log("DataId:"+ dataID)
        if(getNextData){getNextData()

        }
    },5000);

}
getData(1,()=>{
    getData(2,()=>{
        getData(3,()=>{
            getData(4)
        })
    })
})///