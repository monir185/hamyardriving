//======================================================
// Initial State
//======================================================

export const initialAuthState = {

    loading: false,

    initialized: false,

    isAuthenticated: false,

    user: null,

    accessToken: null,

    refreshToken: null,

    subscription: null,

    wallet: null,

    devices: [],

};

//======================================================
// Action Types
//======================================================

export const AUTH_ACTIONS = {

    INITIALIZE: "INITIALIZE",

    LOGIN: "LOGIN",

    LOGOUT: "LOGOUT",

    SET_LOADING: "SET_LOADING",

    UPDATE_USER: "UPDATE_USER",

    UPDATE_SUBSCRIPTION: "UPDATE_SUBSCRIPTION",

    UPDATE_WALLET: "UPDATE_WALLET",

    UPDATE_DEVICES: "UPDATE_DEVICES",

};

//======================================================
// Reducer
//======================================================

export default function authReducer(

    state,

    action

) {

    switch (action.type) {

        //------------------------------------------

        case AUTH_ACTIONS.SET_LOADING:

            return {

                ...state,

                loading: action.payload,

            };

        //------------------------------------------

        case AUTH_ACTIONS.INITIALIZE:

            return {

                ...state,

                initialized: true,

                loading: false,

                ...action.payload,

            };

        //------------------------------------------

        case AUTH_ACTIONS.LOGIN:

            return {

                ...state,

                loading: false,

                initialized: true,

                isAuthenticated: true,

                ...action.payload,

            };

        //------------------------------------------

        case AUTH_ACTIONS.LOGOUT:

            return {

                ...initialAuthState,

                initialized: true,

            };

        //------------------------------------------

        case AUTH_ACTIONS.UPDATE_USER:

            return {

                ...state,

                user: action.payload,

            };

        //------------------------------------------

        case AUTH_ACTIONS.UPDATE_SUBSCRIPTION:

            return {

                ...state,

                subscription: action.payload,

            };

        //------------------------------------------

        case AUTH_ACTIONS.UPDATE_WALLET:

            return {

                ...state,

                wallet: action.payload,

            };

        //------------------------------------------

        case AUTH_ACTIONS.UPDATE_DEVICES:

            return {

                ...state,

                devices: action.payload,

            };

        //------------------------------------------

        default:

            return state;

    }

}