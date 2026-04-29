import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import ReduxWrapper from "@/Redux/ReduxWrapper";
import '../styles/colorPattern.css'
import 'react-quill-new/dist/quill.snow.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import DashWrapper from "@/Components/Wrappers/DashWrapper";
import '../styles/table.css'


export const metadata = {
  title: 'Merida Admin Panel',
  description: 'Event management Admin Panel',
  icons: {
    icon: '/Logo/favicon.ico'
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ToastContainer autoClose={400} position="top-center" />
        <ReduxWrapper>
          {children}
        </ReduxWrapper>
      </body>
    </html>
  );
}
