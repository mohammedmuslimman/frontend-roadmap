import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';


const Button1 = () => {
  return (
    <>
      <Stack spacing={2} direction="row">
        <Button variant="contained" color="success">
          Success
        </Button>{" "}
        <Button variant="outlined" startIcon={<DeleteIcon />}>
          Delete
        </Button>
        <Button variant="contained" endIcon={<SendIcon />}>
          Send
        </Button>
      </Stack>
      
   
    </>
  );
};

export default Button1;

