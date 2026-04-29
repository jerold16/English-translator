import { GoogleOAuthProvider } from '@react-oauth/google'
import React from 'react'
import GoogleAuthLogin from '../Homecom/GoogleAuthLogin'

const GoogleButton = ({ text, callBack }) => {
    return (
        <div>
            <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID} >

                <GoogleAuthLogin text={text} callBack={callBack} />

            </GoogleOAuthProvider>
        </div>
    )
}

export default GoogleButton