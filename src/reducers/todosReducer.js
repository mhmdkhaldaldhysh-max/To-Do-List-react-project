import { v4 as uuidv4 } from 'uuid';
export default function reducer(currentTodos,action){

switch (action.type) {

    case "added":{

     const newTodo={

      id:uuidv4(),
      title:action.payload.newTitle,
      details:"",
      iscompleted:false,
    };

    const updatedTodos=[...currentTodos,newTodo]
    localStorage.setItem("todos",JSON.stringify(updatedTodos))

     return updatedTodos
}

case "deleted":{

            const updatedTodos=currentTodos.filter((t)=>{

              return action.payload.id != t.id
            })
               localStorage.setItem("todos",JSON.stringify(updatedTodos))
             return updatedTodos   
}

case "updated":{

             const updatedTodos=currentTodos.map((t)=>{
      
                if(t.id==action.payload.id){
      
                       return {...t,title:action.payload.title,details:action.payload.details}
                 } else{
      
                   return t
                 }  
            })
                localStorage.setItem("todos",JSON.stringify(updatedTodos))
              return updatedTodos
}

case "get":{

    const storageTodos=JSON.parse(localStorage.getItem("todos")) ?? []
    return storageTodos
}

case "check":{

        const updatedTodos=currentTodos.map((t)=>{
       
             if(action.payload.id==t.id){

              const updatedTodo={
               ...t,iscompleted :!t.iscompleted
              }
              return updatedTodo    
             }
       
             return t;
           })
       
           localStorage.setItem("todos",JSON.stringify(updatedTodos))
           return updatedTodos
}

  default:{

    throw Error("Unknown Action " + action.type)
  }

    }
}
 