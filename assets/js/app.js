let todoUrl = `https://jsonplaceholder.typicode.com/todos`; 

const spinner= document.getElementById('spinner');

const addTodo =document.getElementById('addTodo');
const updateTodo =document.getElementById('updateTodo');
const titleControl= document.getElementById('title');
const completedControl= document.getElementById('completed');

const todoContainer= document.getElementById('todoContainer');
const todoForm= document.getElementById('todoForm');


let movieArr =[];

function snackbar(msg,icon){ 
            swal.fire({ 
                 title:msg,
                 icon:icon ,
                 timer:3000
            })
}


async function fetchTodo(){ 
    spinner.classList.remove('d-none')
     
    
    try{ 
        let response = await fetch(todoUrl,{ 
                        method:'GET',
                        headers:{ 
                             'content-type':"application/json",
                             Auth:'Get token from'
                        }   
                   });
           let todos = await response.json();
              todoArr = todos ;
                    console.log(todoArr);
              createCards(todoArr);
         }  
         catch(err){ 
             snackbar(err,'error');
         }
         finally{ 
              spinner.classList.add('d-none')
         }
}


fetchTodo();


function createCards(arr){ 
    let res =  ' ';
    arr.forEach(ele => {
         res +=`<div class="col-md-4 mt-4 mb-4" id=${ele.id}>
                    <div class="card h-100">
                        <div class="card-header">
                            <h4>Status: <span class="badge ${ele.completed==true ? "bg-success" : 'bg-danger' } text-light">${ele.completed==true ? "Completed": "Pending" }</span></h4>
                        </div>
                        <div class="card-body">
                            <h4>${ele.title}</h4>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-inline-block btn-outline-primary"> <i class="fa-solid fa-pen-to-square"></i></button>
                            <button onclick='onRemove(this)' class="btn btn-inline-block btn-outline-danger p-10"> <i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>  
                </div>`
    });
    
     todoContainer.innerHTML= res;

}





async function onSubmit(eve){ 
          eve.preventDefault();
     
 let newObj= { 
               title:titleControl.value ,
               completed:completedControl.value 
             } 

            movieArr.push(newObj);
     
    try{ 

      let response= await fetch(todoUrl,{ 
                     method:'POST',
                     headers:{ 
                         'content-type':'application/json',
                          Auth:'Get token from'
                     } ,
                     body:JSON.stringify(newObj)
               }) 
             

          createSingleCard(newObj);
           snackbar('new todo added..!', 'success');
     }catch(err){ 

           snackbar(err,'error');

     }finally{ 
         spinner.classList.add('d-none');
     }

} 


function createSingleCard(newObj){ 
         let div = document.createElement('div');
          div.id = newObj.id;
          div.className =`col-md-4 mt-4 mb-4`
          div.innerHTML = 
              ` <div class="card h-100">
                        <div class="card-header">
                            <h4>Status: <span class="badge ${newObj.completed ? "bg-success" : 'bg-danger' } text-light">${newObj.completed ? "Completed":"Pending"}</span></h4>
                        </div>
                        <div class="card-body">
                            <h4>${newObj.title}</h4>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-inline-block btn-outline-primary"> <i class="fa-solid fa-pen-to-square"></i></button>
                            <button onclick='onRemove(this)' class="btn btn-inline-block btn-outline-danger p-10"> <i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>` 
        
      todoContainer.prepend(div);   
} 




function onEdit(ele){ 
    let editId= ele.closest('.col-md-4').id;
        localStorage.setItem('editId',editId);
    let editObj= todoArr.find((ele)=>ele.id == editId);

    titleControl.value = editObj.title ;
    completedControl.value = editObj.completed == true ? 'Completed':'Pending';
 
    addTodo.classList.add('d-none');
    updateTodo.classList.remove('d-none');
     
    window.scrollTo({top:0,behavior:'smooth'});


}



async function onUpdate(){
     let update = localStorage.getItem('editId');

     let updateUrl = `${todoUrl}/${update}`; 

     let updateObj ={ 
             title:titleControl.value ,
             completed:completedControl.value ,
          }

    try{ 
       
        let response = await fetch(todoUrl,{ 
                    method:"PATCH",
                    headers:{ 
                        'content-type':"application/json",
                        Auth:'Get token from' 
                    }      ,
                    body:JSON.steringify(updateObj)  
        }) ;

          await response.json();

          updateCard(updsateObj); 



      } catch(err){ 

           snackbar(err,'error');

     }finally{ 
         spinner.classList.add('d-none');
     }
 }




 function updateCard(){ 
    
    let update = localStorage.getItem('editId');
    let div = document.getElementById(update);
    
     div.innerHTML= ` <div class="card h-100">
                        <div class="card-header">
                            <h4>Status: <span class="badge ${updateObj.completed==true ? "bg-success" : 'bg-danger' } text-light">${updateObj.completed==true ? "Completed":"Pending"}</span></h4>
                        </div>
                        <div class="card-body">
                            <h4>${updateObj.title}</h4>
                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-inline-block btn-outline-primary"> <i class="fa-solid fa-pen-to-square"></i></button>
                            <button onclick='onRemove(this)' class="btn btn-inline-block btn-outline-danger p-10"> <i class="fa-solid fa-trash"></i></button>
                        </div>
                    </div>`; 

    addTodo.classList.remove('d-none');
    updateTodo.classList.add('d-none');
    div.scrollIntoView({block:'center', behavior:'smooth'});
    
    snckbar('updated successfully', 'success');
        
}









todoForm.addEventListener('submit', onSubmit);

updateTodo.addEventListener('click', onUpdate);