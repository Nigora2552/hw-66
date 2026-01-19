import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from "@mui/material/Box";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import {NavLink} from "react-router-dom";
import {Button} from "@mui/material";
import type {TrackerCalories} from "../../types";

interface Props {
    calories: TrackerCalories;
    onDeleteMeal: (id: string) => void;
}

const KcalCard: React.FC<Props> = ({calories,onDeleteMeal}) => {

    return (
        <>
            <Card sx={{width: '80%', display: 'flex', alignItems: 'center', margin: ' 20px auto 20px'}}>
                <CardContent
                    style={{display: 'flex', alignItems: 'center', justifyContent: "space-between", width: '100%'}}>
                    <Box>
                        <Typography gutterBottom variant="h6" component="span">
                            {calories.type}
                        </Typography>
                        <Typography variant="h6" component="p" sx={{color: 'text.secondary'}}>
                            {calories.description}
                        </Typography>
                    </Box>
                    <Typography variant="body2" style={{margin: '0 20px'}}>
                        {calories.kcal} kcal
                    </Typography>

                </CardContent>
                <CardActions sx={{marginLeft: 'auto', display: 'flex', flexDirection: 'column', gap: '10px'}}>
                    <Button to={`meals/${calories.id}/edit`} component={NavLink}><EditIcon/></Button>
                    <Box sx={{display: 'flex', alignItems: 'center'}}>
                        <DeleteIcon onClick={() => onDeleteMeal(calories.id)}/>
                    </Box>
                </CardActions>
            </Card>
        </>
    );
};

export default KcalCard;