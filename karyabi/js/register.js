$(".btn-circ-blu").on("click",function(){
  $("#h2").append(`<h3 id="h3">`+"<label for='inp'>مهارت خود را اضافه کنید:</label>"+"<input type='text' id='inp'>"+"<div class='btn-circ-red'><span class='minus-sign'>-</span></div>"+`</h3>`);
  $("div[class='btn-circ-red']").on("click",function(){
    $(this).parent().remove();
  });
});
