import { useMemo } from "react"
import { categories } from "../data"
import { PencilSquareIcon, TrashIcon } from '@heroicons/react/24/outline'
import { useActivity } from "../hooks/useActivity"

// type ActivityListProps = {
//     activities: Activity[],
//     dispatch: Dispatch<ActivityActions>
// }

export default function ActivityList() {
    const {state, dispatch} = useActivity()
    const {activities} = state!

    const categoryName = useMemo(() => 
        (activityID: number) => categories.map(cat => cat.id === activityID ? cat.name : '')
    , [activities])

    const isEmptyActivities = useMemo(() => activities.length === 0, [activities])

    return (
        <>
            <h2 className="text-4xl font-bold text-slate-600 text-center">Comida y Actividades</h2>

            {
                isEmptyActivities ?
                <p className="text-center my-5">No hay actividades aún</p>
                :
                activities.map(activity => (
                    <div key={activity.id} className="bg-white shadow px-5 py-10 flex justify-between rounded-lg mt-5">
                        <div className="space-y-2 relative">
                            <p className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold 
                            ${activity.category === 1 ? 'bg-lime-500' : 'bg-orange-500'}`}>
                                {categoryName(+activity.category)}
                            </p>
                            <h3 className="text-2xl pt-5 font-bold text-slate-700">{activity.activity}</h3>
                            <p className="font-black text-4xl text-lime-500">
                                {activity.calories} {' '}
                                <span>Calorías</span>
                            </p>

                        </div>
                        <div className="flex gap-5 items-center">
                                <button className="" onClick={() => dispatch({type: 'set-activeId', payload: {id: activity.id}})}>
                                    <PencilSquareIcon className="h-8 w-8 text-gray-800" ></PencilSquareIcon>
                                </button>
                                <button className="" onClick={() => dispatch({type: 'delete-activity', payload: {id: activity.id}})}>
                                    <TrashIcon className="h-8 w-8 text-red-500" ></TrashIcon>
                                </button>
                        </div>
                    </div>
                ))
            }
        </>
    )
}
