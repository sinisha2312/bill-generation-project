// object by literal

// sini = {
//     id:64,
//     name:"sinisha",
//     email:"sinisha2412@gmail.com",
//     phnum:1234567890
// }
// document.write(sini.id+" "+sini.name+ " "+sini.email)
 

// object by instance

// var sini = new Object();
// sini.id=64;
// sini.name="sinisha";
// document.write(sini.id+" "+sini.name);

// by using object constructor

// const sini = {
//     fn:"sinisha",
//     username:"lolli",

//     get : function(){
//         return this.username + " " +this.fn;
//     }
// }
// console.log(sini.get());

function sini(id,name,username){
    this.id=id;
    this.name=name;
    this.username=username;
}
  
 e= new sini(2312,"sinish@","lollipop");

 document.write(e.name+e.username+"_"+e.id);