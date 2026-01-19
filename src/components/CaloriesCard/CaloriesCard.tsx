import type {TrackerCalories, TrackerCaloriesAPI} from "../../types";
import KcalCard from "./KcalCard.tsx";
import {useCallback, useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import Spinner from "../UI/Spinner/Spinner.tsx";
import TotalPrice from "../TotalPrice/TotalPrice.tsx";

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


    return (
        <>
            {loading && <Spinner/>}
            {!loading && calories.length === 0 && (<p>No tracker calories, Please add</p>)}
            <TotalPrice/>
            {!loading && calories.length > 0 && (
                calories.map(calorie => (
                    <KcalCard calories={calorie} key={calorie.id}/>

                ))
            )}
        </>
    );
};

export default CaloriesCard;