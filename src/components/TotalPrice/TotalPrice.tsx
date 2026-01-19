import  {useCallback, useEffect, useState} from 'react';
import type { TrackerCaloriesAPI} from "../../types";
import axiosApi from "../../axiosApi.ts";
import Box from "@mui/material/Box";
import {Button} from "@mui/material";
import {NavLink} from "react-router-dom";
import Spinner from "../UI/Spinner/Spinner.tsx";

const TotalPrice = () => {
    const [loading, setLoading] = useState<boolean>(false);
    const [totalPrice, setTotalPrice] = useState<number>(0);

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

               const total = kcalArray.reduce((acc,item) => {
                    acc += item.kcal
                    return acc;
                },0)

                setTotalPrice(total)
            }
        } finally {
            setLoading(false);

        }
    }, [])

    useEffect(() => {
        void fetchCalories()
    }, [fetchCalories]);

    return (
      <>
          {loading && <Spinner/>}
          {!loading && (
              <Box sx={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                  <p><strong>Total calories: </strong>{totalPrice}  kcal</p>
                  <Button variant="outlined"
                          component={NavLink}
                          to={'/meals/new'}>Add new meal </Button>
              </Box>
          )}
      </>
    );
};

export default TotalPrice;