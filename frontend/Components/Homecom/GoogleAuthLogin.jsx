'use client'
import { GoogleLogin, GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google'
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';
import Image from 'next/image';
import React from 'react'
import googleLogo from '../../public/image/google.png'



const GoogleAuthLogin = ({ text, callBack }) => {
    let authEmail = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                let response = await axios.get(`https://www.googleapis.com/oauth2/v3/userinfo`, {
                    headers: {
                        Authorization: `Bearer ${tokenResponse.access_token}`,
                    },
                })
                console.log('Google user info:', response.data);
                callBack?.(response.data)
            } catch (error) {
                console.log(error);
            }
        },
        ux_mode: "redirect",
        redirect_uri: "http://localhost:9955",
        onError: (error) => {
            console.log(error);

        }
    })
    return (
        <div>
            <button className=' bg-[#197EFF] text-white my-3 rounded p-2 items-center !text-sm
            mulish gap-3 fw-medium flex justify-center w-full  ' onClick={() => authEmail()} >
                <Image src={googleLogo} width={30} height={30} alt='GoogleLogo'
                    className=' bg-white rounded-full p-1 ' />
                {text || "Sign In With Google"}
            </button>
        </div>
    )
}

export default GoogleAuthLogin