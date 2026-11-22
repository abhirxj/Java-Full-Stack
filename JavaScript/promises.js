// const promiseOne = new Promise(function(resolve,reject){
//     //DO an async call
//     //DB calls , cryptography, network

//     setTimeout(function(){
//         console.log('Async task is complete');
//         resolve();
//     },1000)
// })
// promiseOne.then(function(){
//     console.log("Promise consumed");
// })


// new Promise(function(resolve,reject){
//     setTimeout(function(){
//         console.log("Async task 2");
//         resolve()
//     },1000)
// }).then(function(){
//     console.log("Async 2 resolved");
// })


//resolve will pass the values to then
// const promiseThree = new Promise(function(resolve,reject){
//     setTimeout(function(){
//         resolve({username: "Abhi" , email: "abhi@gmail.com"})
//     } ,1000)
// })
// promiseThree.then(function(user){
//     console.log(user);  
// })

//understand promise 4
// const promiseFour = new Promise( function(resolve,reject){
//     setTimeout(function(){
//         let error = true;
//         if(!error){
//             resolve({username: "Abhiraj" , password: "123"})
//         }else{
//             reject('ERROR: Something went wrong')
//         }
//     },1000)
// })

// promiseFour.then((user) => {
//     console.log(user);
//     return user.username;
// }).then((username) => {
//     console.log(username);
// }).catch((err) => {
//     console.log(err);
// }).finally( ()=> console.log(" finally: The promise is either resolved or rejected"));


// const promiseFive = new Promise(function(resolve,reject){
//       setTimeout(function(){
//         let error = true;
//         if(!error){
//             resolve({username: "Javascript" , password: "123"})
//         }else{
//             reject('ERROR: JS went wrong')
//         }
//     },1000)
// })
// async function consumePromiseFive(){
//     try{
//         const response = await promiseFive
//         console.log(response);
//     }catch(error){
//         console.log(error);   
//     }
    
// }
// consumePromiseFive()
//async wait connot handle errors on thier own - require expicit try catch

// thoery: then ,catch ,finally in promise => async await code
//use await to wait for the operations to be completed 
// async function getAllUsers(){
//    try{
//         const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
//         // console.log(response);
        
//         const data = await response.json()
//         console.log(data);
//    }catch(error){
//     console.log("E:" , error);
//    }
// }
// getAllUsers() 


//doing same above thing using different syntax
fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json()
})
.then( (data) => {
    console.log(data);  
})
.catch((error) => {
    console.log(error);
})