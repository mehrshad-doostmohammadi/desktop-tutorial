$(function (){
    $("#btn").on("click", function(){
        if($("#usr").val()==="mehrshad" && $("#psw").val()=== "1234"){
        window.location.href = '../index.html';
        }
        else{
            alert("نام کاربری یا کلمه عبور اشتباه است،لطفا دوباره تلاش کنید");
        }
    });
});
//code bray vorod login ba username va password moshakhas.