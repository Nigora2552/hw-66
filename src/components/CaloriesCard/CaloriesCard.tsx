import type {TrackerCalories, TrackerCaloriesAPI} from "../../types";
import KcalCard from "./KcalCard.tsx";
import {useCallback, useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import Spinner from "../UI/Spinner/Spinner.tsx";
import TotalPrice from "../TotalPrice/TotalPrice.tsx";
import {toast} from "react-toastify";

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

    const onDeleteMeal = async (id: string) => {
        try {
            setLoading(true);
            await axiosApi.delete(`/meals/${id}.json`);
            toast.success('Your meal will be delete successfully!');
            void fetchCalories()
        } finally {
            setLoading(false);
        }
    }


    return (
        <>
            {loading && <Spinner/>}
            <TotalPrice />
            {!loading && calories.length === 0 && (<p style={{textAlign: 'center'}}>No meals, Please add</p>)}
            {!loading && calories.length > 0 && (
                calories.map(calorie => (
                    <KcalCard calories={calorie} key={calorie.id} onDeleteMeal={onDeleteMeal}/>

                ))
            )}
        </>
    );
};

export default CaloriesCard;