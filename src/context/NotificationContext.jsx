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

        (message, title = "موفق") =>

            notify({

                type: "success",

                title,

                message,

            }),

        [notify]

    );


    const error = useCallback(

        (message, title = "خطا") =>

            notify({

                type: "error",

                title,

                message,

            }),

        [notify]

    );


    const warning = useCallback(

        (message, title = "هشدار") =>

            notify({

                type: "warning",

                title,

                message,

            }),

        [notify]

    );


    const info = useCallback(

        (message, title = "اطلاعیه") =>

            notify({

                type: "info",

                title,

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