import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from "@mui/material/Box";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';


interface Props{
    type: string;
    description: string;
    kcal: number;
}
const KcalCard:React.FC<Props> = ({type,description,kcal}) => {
    return (
  <>

      <Card sx={{width: '80%', display: 'flex',alignItems: 'center' ,margin: ' 20px auto 20px'}}>
          <CardContent style={{display: 'flex', alignItems: 'center', justifyContent: "space-between",width: '100%'}}>
              <Box>
                  <Typography gutterBottom variant="h6" component="span">
                      {type}
                  </Typography>
                  <Typography variant="h6" component="p" sx={{color: 'text.secondary'}}>
                      {description}
                  </Typography>
              </Box>
              <Typography variant="body2"  style={{margin: '0 20px'}}>
                  {kcal} kcal
              </Typography>

          </CardContent>
          <CardActions sx={{marginLeft: 'auto',display: 'flex', flexDirection: 'column', gap: '10px'}}>
              <EditIcon />
              <DeleteIcon />
          </CardActions>
      </Card>
  </>
    );
};

export default KcalCard;