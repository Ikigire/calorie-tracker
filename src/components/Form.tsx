import { useEffect, useState, type ChangeEvent, type FormEvent } from "react"
import { v4 as uuidv4 } from "uuid"
import { categories } from "../data"
import { type Activity } from "../types/activity"
import { useActivity } from "../hooks/useActivity"

// type FormProps = {
//     dispatch: Dispatch<ActivityActions>,
//     state: ActivityState
// }

const formInitialState: Activity = {
    id: uuidv4(),
    category: categories[0].id,
    activity: '',
    calories: 0
}

export default function Form() {
    const {state, dispatch} = useActivity()

    const [formData, setFormData] = useState<Activity>(formInitialState)

    // useEffect
    useEffect(() => {
        if (!state!.activeId)
            return;

        const selectedActivity = state!.activities.find(activity => activity.id === state!.activeId)
        setFormData(selectedActivity!)
    }, [state!.activeId])

    // handlers
    const handleChanges = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const isNumberField = ["category", "calories"].includes(e.target.id)
        
        setFormData({
            ...formData,
            [e.target.id]: isNumberField ? +(e.target.value): e.target.value
        })
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        
        dispatch({
            type: 'save-activity',
            payload: formData
        })

        setFormData({
            ...formInitialState,
            id: uuidv4()
        })
    }

    // helpers
    const isValidForm = (): boolean => {
        return formData.activity.trim().length > 0 && formData.calories > 0
    }
  
    return (
    <form onSubmit={handleSubmit} className="space-y-5 bg-white shadow p-10 rounded-lg">
        <div className="grid grid-cols-1 gap-3">
            <label className="font-bold" htmlFor="category">Categoría</label>
            <select className="border border.slate-300 p-2 rounded-lg w-full bg-white"
                value={formData.category}
                onChange={handleChanges}
                name="" 
                id="category">
                {
                    categories.map(category => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))
                }
            </select>
        </div>
        <div className="grid grid-cols-1 gap-3">
            <label className="font-bold" htmlFor="activity">Activididad</label>
            <input id="activity" 
                type="text"
                value={formData.activity}
                onChange={handleChanges}
                className="border border-slate-300 p-2 rounded-lg"
                placeholder="Ej. Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
            />
        </div>
        <div className="grid grid-cols-1 gap-3">
            <label className="font-bold" htmlFor="calories">Calorías</label>
            <input id="calories" 
                type="number"
                value={formData.calories}
                onChange={handleChanges}
                className="border border-slate-300 p-2 rounded-lg"
                placeholder="Ej. 300, 500"
            />
        </div>
        <input className="bg-gray-800 hover:bg-gray-900 w-full p-2 font-bold uppercase text-white cursor-pointer disabled:opacity-10" 
            type="submit" 
            value={ formData.category == 1? "Guardar Comida": "Guardar Ejercicio"} 
            disabled={!isValidForm()}
            />
    </form>
  )
}
