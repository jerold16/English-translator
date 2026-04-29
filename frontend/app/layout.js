import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import 'react-quill-new/dist/quill.snow.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer } from "react-toastify";
import '@/styles/font.css'
import ReduxWrapper from "@/Redux/ReduxWrapper";
import '@/styles/colorPattern.css'
import LoginModel from "@/Components/Models/LoginModel";
import SignUpModal from "@/Components/Models/SignUpModal";
import ProtectWrapper from "../Components/Wrappers/ProtectWrapper";

export const metadata = {
  title: 'Merida',
  description: 'Merida acoustic',
  icons: {
    icon: '/Logo/favicon.ico'
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Mulish:ital,wght@0,200..1000;1,200..1000&family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
          rel="stylesheet"></link>
      </head>
      <body className=" poppins " >
        <ToastContainer position="top-center" autoClose={600} />
        <ReduxWrapper>
          <LoginModel />
          <SignUpModal />
          {children}
        </ReduxWrapper>
      </body>
    </html>
  );
}
