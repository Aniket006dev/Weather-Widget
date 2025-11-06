import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';

export default function MaterialUi(){
    return (
        <>
        <Button variant="contained">Contained</Button>
        <Button variant="contained" disabled>
        Disabled
      </Button>
      <Button variant="outlined" color="error">
        Error
      </Button>
       <Button loading variant="outlined" loadingPosition="end">
          Submit
        </Button>
        <div>
            <Alert severity="error">This is an error Alert.</Alert>
        </div>
        </>
    )
}