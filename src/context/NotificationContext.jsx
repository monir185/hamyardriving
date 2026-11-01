import {

    createContext,

    useReducer,

    useCallback,

} from "react";

import notificationReducer, {

    initialNotificationState,

    NOTIFICATION_ACTIONS,

} from "../reducers/notificationReducer";


//======================================================
// Context
//======================================================

export const NotificationContext = createContext(null);


//======================================================
// Provider
//======================================================

export function NotificationProvider({

    children,

}) {

    const [

        state,

        dispatch,

    ] = useReducer(

        notificationReducer,

        initialNotificationState

    );


    //==================================================
    // Add Notification
    //==================================================

    const notify = useCallback(({

        type = "info",

        title = "",

        message = "",

        duration = 4000,

    }) => {

        const id =

            Date.now().toString() +

            Math.random().toString(36).slice(2);

        dispatch({

            type: NOTIFICATION_ACTIONS.PUSH,

            payload: {

                id,

                type,

                title,

                message,

                duration,

            },

        });

        return id;

    }, []);


    //==================================================
    // Remove Notification
    //==================================================

    const remove = useCallback((id) => {

        dispatch({

            type: NOTIFICATION_ACTIONS.REMOVE,

            payload: id,

        });

    }, []);


    //==================================================
    // Clear All
    //==================================================

    const clear = useCallback(() => {

        dispatch({

            type: NOTIFICATION_ACTIONS.CLEAR,

        });

    }, []);


    //==================================================
    // Helper Methods
    //==================================================

    const success = useCallback(

        (message,) =>

            notify({

                type: "success",

               

                message,

            }),

        [notify]

    );


    const error = useCallback(

        (message,) =>

            notify({

                type: "error",


                message,

            }),

        [notify]

    );


    const warning = useCallback(

        (message,) =>

            notify({

                type: "warning",


                message,

            }),

        [notify]

    );


    const info = useCallback(

        (message, ) =>

            notify({

                type: "info",

                

                message,

            }),

        [notify]

    );


//==================================================
// Context Value
//==================================================

const value = {

    notifications: state.notifications,

    notify,

    remove,

    clear,

    success,

    error,

    warning,

    info,

};
    //==================================================
    // Provider
    //==================================================

    return (

        <NotificationContext.Provider

            value={value}

        >

            {children}

        </NotificationContext.Provider>

    );

}