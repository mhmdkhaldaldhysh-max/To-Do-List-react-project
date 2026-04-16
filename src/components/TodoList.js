import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Todo from './Todo';
import { useState, useEffect, useMemo } from 'react';
import { useTodos,useTodosDispatch } from '../contexts/todoContext';
import { useToast } from '../contexts/ToastContext';

export default function TodoList() {

  const todos=useTodos()
  const dispatch=useTodosDispatch()
  const {showHideToast}=useToast()
  const [titleInput,setTitleInput]=useState("")
  const [dispalyedButtonType,setDispalyedButtonType]=useState("all")
  const [showDeleteDialog,setShowDeleteDialog]=useState(false)
  const [showUpdateDialog,setShowUpdateDialog]=useState(false)
  const [dialogTodo,setDialogTodo]=useState("")

  const completed=useMemo(()=>{
        return  todos.filter((t)=>{
      return t.iscompleted
  })
  },[todos])

 const notcompleted=useMemo(()=>{
        return  todos.filter((t)=>{
      return !t.iscompleted
  })
  },[todos])

  let todosToBeRendered=todos

  if(dispalyedButtonType=="completed"){

     todosToBeRendered=completed
  }else if(dispalyedButtonType=="not-completed"){

     todosToBeRendered=notcompleted
  }else{

    todosToBeRendered=todos
  }

  useEffect(()=>{

         dispatch({

          type:"get"
         })
  }, [])

    function handleAddClick(){

      dispatch({
        type:"added",
        payload:{
          newTitle:titleInput
        }
      })
    setTitleInput("")
    showHideToast("تمت الاضافه بنجاح")
  }

  function changeButtonType(e){

    setDispalyedButtonType(e.target.value)
  }

     function handleDeleteClose(){

        setShowDeleteDialog(false)
    }
    
    function openDeleteDialog(todo){

      setDialogTodo(todo)
      setShowDeleteDialog(true)
    }

    function handleDeleteConfirmation(){

            dispatch({

              type:"deleted",
              payload:dialogTodo
            })
            setShowDeleteDialog(false)
            showHideToast("تم الحذف بنجاح")
      }

         function handleUpdateClose(){
      
              setShowUpdateDialog(false)
           }

       function openUpdateDialog(todo){

              setDialogTodo(todo)
              setShowUpdateDialog(true)
         }
      
         function handleUpdateConfirmation(){
      
              dispatch({

                type:"updated",
                payload:dialogTodo
              })
              setShowUpdateDialog(false)
              showHideToast("تم التحديث بنجاح")
          }

      const todosjsx=todosToBeRendered.map((t)=>{

    return <Todo todo={t} key={t.id} showDelete={openDeleteDialog} showUpdate={openUpdateDialog}/>
  })

  return (
 <>
   <Dialog
          style={{direction:"rtl"}}
          open={showDeleteDialog}
          onClose={handleDeleteClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
        >
          <DialogTitle id="alert-dialog-title">
           هل انت متاكد من رغبتك في حذف المهمه؟
          </DialogTitle>
          <DialogContent>
            <DialogContentText id="alert-dialog-description">
  لا يمكنك التراجع عن الحذف بعد اتمامه          
            </DialogContentText>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleDeleteClose}>اغلاق</Button>
            <Button  autoFocus onClick={handleDeleteConfirmation}>نعم, قم بالحذف</Button>
          </DialogActions>
        </Dialog>

      <Dialog
        style={{direction:"rtl"}}
        open={showUpdateDialog}
        onClose={handleUpdateClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
    تعديل مهمه            
        </DialogTitle>
        <DialogContent>
     <TextField
              autoFocus
              margin="dense"
              id="name"
              label="عنوان المهمه"
              fullWidth
              variant="standard"
              value={dialogTodo.title}
              onChange={(e)=>{
                setDialogTodo({...dialogTodo,title:e.target.value})
              }}
            />
                <TextField
              autoFocus
              margin="dense"
              id="name"
              label="التفاصيل"
              fullWidth
              variant="standard"
              value={dialogTodo.details}
              onChange={(e)=>{
                setDialogTodo({...dialogTodo,details:e.target.value})
              }}
            />

        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose}>اغلاق</Button>
          <Button  autoFocus onClick={handleUpdateConfirmation}>تاكيد</Button>
        </DialogActions>
      </Dialog>

   <Container maxWidth="sm">
     <Card sx={{minwidth: 275}} style={{maxHeight:"80vh",overflow:"scroll"}}> 
     <CardContent>
      <Typography variant='h3'>
        مهامي
      </Typography>
        <Divider />

       <ToggleButtonGroup
        value={dispalyedButtonType}
        exclusive
        onChange={changeButtonType}
        style={{marginTop:"30px",direction:"ltr"}}
        color="primary"
      >
        <ToggleButton value={"not-completed"} >غير المنجز</ToggleButton>
        <ToggleButton value={"completed"}> المنجز</ToggleButton>
        <ToggleButton value={"all"}>الكل</ToggleButton>
      </ToggleButtonGroup>
      {todosjsx}

      <Grid container spacing={2} style={{marginTop:"20px"}}>
        <Grid size={8} >
                 <TextField id="outlined-basic" label="عنوان المهمه" variant="outlined" style={{width:"100%"}} value={titleInput} onChange={(e)=>{
                  setTitleInput(e.target.value)
                 }}/>
        </Grid>
        <Grid size={4} >
          
          <Button variant="contained" style={{width:"100%",height:"100%"}} onClick={handleAddClick} disabled={titleInput.length==0} >اضافه</Button>
        </Grid>
       
      </Grid>
 
    </CardContent>
    </Card>  
  </Container>
  </>
  );
}