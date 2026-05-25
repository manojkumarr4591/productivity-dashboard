function openFeatures(){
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
}
openFeatures();

let form = document.querySelector('.addTask form')
let taskInput = document.querySelector('.addTask form #task-input')
let taskDetailsInput = document.querySelector('.addTask form textarea')
let taskCheckbox = document.querySelector('.addTask form #check')

let CurrentTask = [
    {
        task:'Mandir jao',
        details:'Mandir jao aur bhagwan se dua karo ki tumhari zindagi me sukh shanti aaye',
        imp: true
    },
    {
        task:'Record a video',
        details:'create a video on how to use this dashboard and upload it on youtube',
        imp: true
    },
    {
        task:'khana khao',
        details:'khana khao aur health ke liye exercise karo',
        imp: false
    },
]
function renderTask(){
    var allTask = document.querySelector('.allTask')

var sum = '';

CurrentTask.forEach(function(elem){
    sum = sum +`<div class="task">
                        <h5>${elem.task} <span class="${elem.imp}"> imp</span></h5>
                        <button>Mark as Completed</button>
                    </div>`
})
allTask.innerHTML = sum;
}

renderTask();


form.addEventListener('submit', function(e){
    e.preventDefault();
    CurrentTask.push({
        task: taskInput.value,
        details: taskDetailsInput.value,
        imp: taskCheckbox.checked
    })
    taskInput.value = '';
    taskDetailsInput.value = '';
    taskCheckbox.checked = false;
    renderTask();


})


