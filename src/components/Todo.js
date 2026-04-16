import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import CheckIcon from '@mui/icons-material/Check';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useTodosDispatch } from '../contexts/todoContext';
import { useToast } from '../contexts/ToastContext';

export default function Todo({todo,showDelete,showUpdate}){

    const dispatch=useTodosDispatch()
    const {showHideToast}=useToast()

         function handleCheckClick() {
            
          dispatch({

            type:"check",
            payload:todo
          })

           showHideToast("تم التعديل بنجاح")
          }

          function handleDeleteDialog() {

             showDelete(todo)    
          }

          function handleUpdateDialog() {

            showUpdate(todo) 
          }

    return(
  
<Card className='card' sx={{minwidth: 275,color:"white",background:"#283593",marginTop:"30px"}}> 
 <CardContent>
   <Grid container spacing={2}>
    <Grid size={8} >
    
    <Typography variant='h5' style={{textAlign:"right",textDecoration: todo.iscompleted ?"line-through" :"none"}}>{todo.title}</Typography>
      <Typography variant='h6' style={{textAlign:"right"}}>{todo.details}</Typography>
    </Grid>
    <Grid size={4} style={{display:"flex",justifyContent:"space-between"}}>
    
<IconButton className='iconbutton' style={{background: todo.iscompleted ?"#8bc34a" :"white",color: todo.iscompleted ?"white" :"#8bc34a",border:"3px solid #8bc34a"}} onClick={handleCheckClick}>
  <CheckIcon />
</IconButton>

<IconButton className='iconbutton' style={{background:"white",color:"#1769aa",border:"3px solid #1769aa"}} onClick={handleUpdateDialog}>
  <ModeEditOutlineOutlinedIcon />
</IconButton>

<IconButton className='iconbutton' style={{background:"white",color:"#b23c17",border:"3px solid #b23c17"}} onClick={handleDeleteDialog}>
  <DeleteOutlineOutlinedIcon />
</IconButton>
  </Grid>
 
</Grid>
  
    </CardContent>

    </Card>

    )
}