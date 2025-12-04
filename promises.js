function getuserdetails(id){
    return new Promise((resolve,reject)=>{
        console.log("subjects called")
         resolve({userdetails:"4406"})

    })
};
function getusersubjects(userroll){
    return new Promise((resolve,reject)=>{
         console.log("subjects called")
         resolve({usersubid:"math"})

    })
};
function getusermarks(usersubid){
    return new Promise((resolve,reject)=>{
         resolve("getting subid",usersubid)

    })
};
getuserdetails("123")
  .then(result => {
    return getusersubjects(result.userroll);
  })
  .then(result => {
    return getusermarks(result.usersubid);
  })
  .then(result => console.log(result))
  .catch(error => console.log(error));
