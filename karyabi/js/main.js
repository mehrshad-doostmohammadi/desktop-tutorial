$("#dl").on("click",function(){
    if(localStorage.getItem("dark")=="false"){
         localStorage.setItem("dark","true");
         $("#lk").attr("href","css/index_dark.css");
         $("#im").attr("src","images/sun.png");
     } else{
         localStorage.setItem("dark","false");
         $("#lk").attr("href","css/index_light.css");
         $("#im").attr("src","images/moon.png");
     }
 });
 if(localStorage.getItem("dark")=="true"){
         $("#lk").attr("href","css/index_dark.css");
         $("#im").attr("src","images/sun.png");
 }
 //dark & light safhe index ba localStorage.