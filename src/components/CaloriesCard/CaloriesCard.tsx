import type {TrackerCalories, TrackerCaloriesAPI} from "../../types";
import KcalCard from "./KcalCard.tsx";
import {useCallback, useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import Spinner from "../UI/Spinner/Spinner.tsx";
import Box from "@mui/material/Box";
import {Button} from "@mui/material";
import {NavLink} from "react-router-dom";

const CaloriesCard = () => {

    const [loading, setLoading] = useState<boolean>(false);
    const [calories, setCalories] = useState<TrackerCalories[]>([]);

    const fetchCalories = useCallback(async () => {
        try {
            setLoading(true);
            const response = await axiosApi<TrackerCaloriesAPI | null>('/meals.json');
            const caloriesObject = response.data;

            if (caloriesObject) {
                const kcalArray = Object.keys(caloriesObject).map(key => {
                    return {
                        ...caloriesObject[key],
                        id: key,
                    }
                });
                setCalories(kcalArray)
            }
        } finally {
            setLoading(false);

        }
    }, [])

    useEffect(() => {
        void fetchCalories()
    }, [fetchCalories]);

    // const total = calories.reduce((acc, item) => {
    //    acc +=item.kcal
    //     return acc;
    // },0)

    return (
       <>
           {loading && <Spinner/>}
           {!loading && calories.length === 0 && (<p>No tracker calories, Please add</p>)}
           <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
               {/*<p>Total calories: {total}</p>*/}
               <Button variant="outlined" component={NavLink} to={'/meals/new'}>Add new meal</Button>
           </Box>
           {!loading && calories.length > 0 && (
               calories.map(calorie => (
                  <KcalCard type={calorie.type} description={calorie.description} kcal={calorie.kcal} key={calorie.id}/>
               ))
           )}
       </>
    );
};

export default CaloriesCard;