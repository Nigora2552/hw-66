import Form from "../Form/Form.tsx";
import {useParams} from 'react-router-dom';
import {useCallback, useEffect, useState} from "react";
import axiosApi from "../../axiosApi.ts";
import type {formMutation} from "../../types";
import Spinner from "../UI/Spinner/Spinner.tsx";

const EditTracker = () => {
    const params = useParams<{ id: string }>();
    const [loading, setLoading] =  useState<boolean>(false)
    const [mealId, setMealId] = useState<formMutation | null>(null)

    const getMeal = useCallback(async (id: string) => {
     try{
         setLoading(true);
         const response = await axiosApi<formMutation | null>(`/meals/${id}.json`);
         const mealObject = response.data;

         if(mealObject){
             setMealId(mealObject)
         }
     } finally {
         setLoading(false);
     }
    }, [])

    useEffect(() => {
        if(params.id){
           void getMeal(params.id)
        }
    }, [params.id, getMeal]);


    return (
        <>
            {loading && <Spinner/>}
            {!loading && mealId && (<Form isEdit={true} defaultValues={mealId} idMeal={params.id}/>)}
        </>
    );
};

export default EditTracker;