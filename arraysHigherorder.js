const num=[10,15,20,25,30,35,40,45,50]



const large=num.find(i=>{
    return i>30
})
console.log(large)
const y=num.reduce((acc,sum)=>{
    return acc+sum
})
console.log(y)