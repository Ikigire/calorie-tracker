import { createContext, useReducer, type Dispatch, type ReactNode } from "react";
import { activityReducer, initialState, type ActivityActions } from '../reducers/activity-reducer';

type ActivityContextProps = {
    state: typeof initialState | undefined,
    dispatch: Dispatch<ActivityActions>
}


type ActivityProviderProps = {
    children: ReactNode
}

export const ActivityContext = createContext<ActivityContextProps>(null!)

//? Force the context to have an initial value
// export const ActivityContext = createContext<ActivityContextProps>({
//     state: initialState,
//     dispatch: (() => undefined) as unknown as Dispatch<ActivityActions>
// })

export const ActivityProvider = ({children}: ActivityProviderProps) => {
    const [state, dispatch] = useReducer(activityReducer, initialState)


    return (
        <ActivityContext.Provider
            value={{
                state,
                dispatch
            }}
        >
            {children}
        </ActivityContext.Provider>
    )
}