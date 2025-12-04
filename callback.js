function getuserdetails(id,getusersubjects){
    console.log("user details",id)
    getusersubjects({userroll:"4406"})
};
function getusersubjects(userroll,getusermarks){
    console.log("user subjects",userroll)
    getusermarks({subid:"math"})
};
function getusermarks(usersubid){
    console.log("user subid",usersubid)
};
getuserdetails("123",function(userroll){
    getusersubjects(userroll,function(usersubid){
        getusermarks(usersubid)
    }
)
}
)