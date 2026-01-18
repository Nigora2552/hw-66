export interface formMutation {
    type: string;
    description: string;
    kcal: number;
}
export interface TrackerCalories{
    id: string;
    type: string;
    description: string;
    kcal: number;
}

export interface TrackerCaloriesAPI{
    [key: string]: formMutation;
}