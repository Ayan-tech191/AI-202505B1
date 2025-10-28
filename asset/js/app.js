$(document).ready(function(){
    function loadpage(page){
        $.ajax({
            url:page +'.html',
            success:function(data){
                $("#content").html(data)

                if(page ==='home'){
                    dataFetching()
                }
            }
        })
        
    }
})  
$("#home").click(function(e){
    e.preventDefault();
    loadpage('home')
})
$("#about").click(function(e){
    e.preventDefault();
    loadpage('about')
})
$("#contact").click(function(e){
    e.preventDefault();
    loadpage('contact')
})
$("#services").click(function(e){
    e.preventDefault();
    loadpage('servisces')
})
$("#gallery").click(function(e){
    e.preventDefault();
    loadpage('gallery')
})
loadpage('home')


// dataFetching

function dataFetching(){
    $.ajax({
        url:'data.json',
        type:'get',
        success:function(user){
            let myhtml=""
            user.forEach(users => {
                myhtml += `<div class="col-4">
<div class="card" style="width: 18rem;">
  <img src="" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>
</div>
`
            });
        }
    })
}
