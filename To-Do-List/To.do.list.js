const todoarray = [{name: 'Make dinner',
                    duedate: '2022-11-03'},
                  {name:'Wash dishes',
                  duedate: '2022-12-12'}]; //to store data

rendertodo();

function rendertodo(){

  let todolistHTML = '';
  // another way of looping ( for loop is in below)

  todoarray.forEach(function(todoobject, index){
    const name = todoobject.name;
    const duedate = todoobject.duedate;

    // this step is generating HTML
    const html = 
    `  
      <div> ${name} </div>
      <div> ${duedate} </div>
      <button class="dlt-btn js-delete-btn">
        Delete
      </button>
     `; 
    todolistHTML += html;
  })

  // for (let i = 0; i < todoarray.length; i ++) {
  //   const todoobject = todoarray[i];

  //   const name = todoobject.name;
  //   const duedate = todoobject.duedate;
  //   // this step is generating HTML
  //   const html = `
      
  //       <div> ${name} </div>
  //       <div> ${duedate} </div>
  //       <button onclick = "
  //       todoarray.splice(${i}, 1);
  //       rendertodo();
  //       "class="dlt-btn">Delete</button> 
  //     `
  //   ; 
  //   todolistHTML += html;
  // }
  document.querySelector('.tododiv').innerHTML = todolistHTML;


  //to interact button using " event listener"
  document.querySelectorAll('.js-delete-btn')
    .forEach((deletebutton , index) => {  //when there is more buttons , we use loop to perform "for each" is used instead of normal loops
      deletebutton.addEventListener('click', () => {
        todoarray.splice(index, 1);
        rendertodo();
      })
    });

}

// to interact button using " event listener"
document.querySelector('.js-add-button')
  .addEventListener('click', () => {
    todoList();
  });
  

function todoList() {

  const inputarray = document.querySelector('.todo-input');
  let name = inputarray.value;

  const inputdate = document.querySelector('.js-date');
  let duedate = inputdate.value;
  
  todoarray.push({name, duedate});
  console.log(todoarray);

  inputarray.value = '';
  rendertodo();
  
}