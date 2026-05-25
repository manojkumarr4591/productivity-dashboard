var allElems = document.querySelectorAll('.elem');
var fullElemPage = document.querySelectorAll('.fullElem');
var fullElemPagebackbtn = document.querySelectorAll('.fullElem .back');


allElems.forEach(function(elem){

    elem.addEventListener('click', function(){

        document.querySelector('.allElems').style.display = 'none';

        fullElemPage[elem.id].style.display = 'block';
    });
});

fullElemPagebackbtn.forEach(function(back){

    back.addEventListener('click', function(){

        document.querySelector('.allElems').style.display = 'flex';

        fullElemPage[back.id].style.display = 'none';
    })

});
