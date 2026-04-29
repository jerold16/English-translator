'use client'
import React, { useRef, useState } from 'react'
import { toast } from 'react-toastify';

const VerificationForm = ({ receviedOtp, loading, setFormData, callBack }) => {
    let [otpArry, setOtpArry] = useState(Array(6).fill(''))
    const [otp, setOtp] = useState(Array(6).fill(""));
    const inputRefs = useRef([]);

    const handleChange = (e, index) => {
        const value = e.target.value.replace(/\D/g, ""); // allow only numbers
        if (!value) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (index < otp.length - 1) {
            inputRefs.current[index + 1].focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            if (otp[index]) {
                const newOtp = [...otp];
                newOtp[index] = "";
                setOtp(newOtp);
            } else if (index > 0) {
                inputRefs.current[index - 1].focus();
            }
        }
    };

    const handlePaste = (e) => {
        const pastedData = e.clipboardData.getData("text").slice(0, 6).split("");
        console.log(pastedData);

        const newOtp = Array(6).fill('');
        console.log(newOtp);

        pastedData.forEach((char, idx) => {
            newOtp[idx] = char;
        });
        console.log(newOtp);

        setOtp([...newOtp]);

        const nextIndex = pastedData.length < 6 ? pastedData.length : 5;
        inputRefs.current[nextIndex]?.focus();
    };
    let verifyOtp = () => {
        if (otp.join('')?.length < 6) {
            toast.warning('Enter the full OTP')
            return
        }
        if (receviedOtp == otp.join('')) {
            callBack?.()
            setOtp(Array(6).fill(''))
        } else {
            toast.error("Enter the properOtp")
        }
    }
    return (
        <div>
            <main className=' mulish ' >
                <div className=' flex gap-[10px] justify-center ' >
                    {otp.map((value, index) => (
                        <input
                            key={index}
                            type="text"
                            maxLength="1"
                            value={value}
                            style={{
                                width: "45px",
                                height: "40px",
                                textAlign: "center",
                                fontSize: "16px",
                            }}
                            className=' border-[#BCBCBC] rounded border-[1.3px] outline-none '
                            ref={(el) => (inputRefs.current[index] = el)}
                            onChange={(e) => handleChange(e, index)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            onPaste={handlePaste}
                        />
                    ))}
                </div>
                {setFormData && <div className=' flex ' >
                    <button onClick={() => setFormData((prev) => ({
                        ...prev,
                        receivedOtp: ''
                    }))} className=' ms-auto text-teal underline !text-xs ' >
                        Edit Data
                    </button>
                </div>}
                <button onClick={() => verifyOtp()} disabled={loading}
                    className=' bg-grd text-white p-2 rounded  my-3 w-full mulish ' >
                    {loading ? 'Loading...' : "Complete Verification"}
                </button>
            </main>
        </div>
    )
}

export default VerificationForm