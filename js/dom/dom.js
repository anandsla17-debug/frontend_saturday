function change(){
    let ptag=document.getElementsByTagName("p")[0];
    ptag.textContent="welcome to student";
   
    console.log(ptag);// debug 
}

function change_bgcolor(){
    let bodytag=document.getElementsByClassName("change-color")[0];
    
    console.log(bodytag);
   let button =document.getElementById("btn");// unique 
   console.log(button.textContent);

       let ptag=document.getElementsByTagName("p")[0];
   if(button.textContent=="Dark"){
 bodytag.style.backgroundColor="black";
 button.textContent="Light";
 ptag.style.color="white";
   }else{
    bodytag.style.backgroundColor="white";
    button.textContent="Dark";
    ptag.style.color="black";
   }

   

}