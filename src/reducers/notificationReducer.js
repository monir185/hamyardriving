//======================================================
// Initial State
//======================================================

export const initialNotificationState = {

    notifications: [],

};

//======================================================
// Action Types
//======================================================

export const NOTIFICATION_ACTIONS = {

    PUSH: "PUSH",

    REMOVE: "REMOVE",

    CLEAR: "CLEAR",

};

//======================================================
// Reducer
//======================================================

export default function notificationReducer(

    state,

    action

) {

    switch (action.type) {

        //------------------------------------------

        case NOTIFICATION_ACTIONS.PUSH:

            return {

                ...state,

                notifications: [

                    ...state.notifications,

                    action.payload,

                ],

            };

        //------------------------------------------

        case NOTIFICATION_ACTIONS.REMOVE:

            return {

                ...state,

                notifications:

                    state.notifications.filter(

                        item =>

                            item.id !== action.payload

                    ),

            };

        //------------------------------------------

        case NOTIFICATION_ACTIONS.CLEAR:

            return {

                ...state,

                notifications: [],

            };

        //------------------------------------------

        default:

            return state;

    }

}