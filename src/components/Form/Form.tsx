import React, {useState} from 'react';
import type {formMutation} from "../../types";
import {Button, Grid, TextField} from "@mui/material";
import {CATEGORY} from "../../constants.ts";
import Typography from "@mui/material/Typography";
import SaveIcon from '@mui/icons-material/Save';
import axiosApi from "../../axiosApi.ts";
import {toast} from "react-toastify";
import {useNavigate} from 'react-router-dom'

interface Props {
    isEdit?: boolean;
    defaultValues?: formMutation;
    idMeal?: string | null;
}

const Form: React.FC<Props> = ({isEdit = false,idMeal=null, defaultValues={
    type: '',
    description: '',
    kcal: 0,
}}) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState<boolean>(false)
    const [form, setForm] = useState<formMutation>(defaultValues);

    const onChangeField = (event: React.ChangeEvent<HTMLTextAreaElement | HTMLSelectElement | HTMLInputElement>) => {
        const {name, value} = event.target;

        setForm(prevState => ({...prevState, [name]: value}));
    }

    const onSubmitForm = async (event: React.FormEvent) => {
        event.preventDefault();


        try {
            setLoading(true);
            if(form.description.trim().length > 0 && form.kcal > 1 && form.type){
                if (isEdit && idMeal) {
                    await axiosApi.put(`/meals/${idMeal}.json`, {...form, kcal: Number(form.kcal)});
                    toast.success('Calories updated successfully!');
                } else {
                    await axiosApi.post('/meals.json', {...form, kcal: Number(form.kcal)});
                    toast.success('Calories created successfully!');
                    navigate('/')
                }
            } else if(form.kcal < 1){
                toast.success('Calories cant be less than zero!');
            } else {
                toast.success('All field must be filled!');
            }
        } finally {
            setLoading(false);

        }

        setForm(defaultValues)
    }

    return (
        <form onSubmit={onSubmitForm}>
            <Typography variant='h4' sx={{textAlign: 'center'}}>
                {isEdit ? 'Edit' : 'Add new'} meal
            </Typography>
            <Grid container spacing={2} sx={{mx: 'auto', width: '50%', mt: 4}}>
                <Grid size={12}>
                    <select
                        style={{width: '100%', padding: '7px',}}
                        name='type'
                        value={form.type}
                        onChange={onChangeField}
                        disabled={loading}
                    >
                        <option value=''>Select category</option>
                        {CATEGORY.map(category => (
                            <option key={category.id} value={category.name}>{category.name}</option>
                        ))}
                    </select>
                </Grid>
                <Grid size={12}>
                    <TextField
                        sx={{width: '100%'}}
                        type='text'
                        minRows={3}
                        id="description"
                        label="description"
                        variant="outlined"
                        name='description'
                        value={form.description}
                        onChange={onChangeField}
                        disabled={loading}
                    />
                </Grid>
                <Grid size={12}>
                    <TextField
                        sx={{width: '100%'}}
                        type='number'
                        id="number"
                        name='kcal'
                        value={form.kcal}
                        onChange={onChangeField}
                        label="kcal"
                        variant="outlined"
                        disabled={loading}
                    />

                </Grid>
                <Grid size={12}>
                    {/*    <Button sx={{width: '100%'}} type='submit' variant='contained'></Button>*/}
                    {/*</Button>*/}
                    <Button
                        fullWidth
                        loading={loading}
                        loadingPosition="end"
                        endIcon={<SaveIcon/>}
                        variant="outlined"
                        type='submit'
                    >
                        {isEdit ? 'Edit' : 'Save'}
                    </Button>
                </Grid>
            </Grid>

        </form>
    );
};

export default Form;