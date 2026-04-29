export const generateOtpMailHtml = (name, otp, contextMessage) => `
<div style="font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #f8fafc; padding: 40px 20px; border-radius: 12px;">
    <div style="background-color: #ffffff; padding: 40px; border-radius: 16px; box-shadow: 0 10px 25px -5px rgba(0,0,0,0.05); border-top: 6px solid #F83965;">
        <div style="text-align: center; margin-bottom: 30px;">
            <p style="font-size: 24px; font-weight: 800; color: #1e293b; letter-spacing: 1px; margin: 0;">MERIDA</p>
        </div>
        
        <h1 style="color: #1e293b; margin-top: 0; font-size: 22px; font-weight: 700;">Hello ${name},</h1>
        <p style="color: #64748b; font-size: 16px; line-height: 1.6;">${contextMessage}</p>
        
        <div style="background-color: #f8fafc; padding: 24px; border-radius: 12px; margin: 35px 0; text-align: center; border: 1px solid #e2e8f0;">
            <p style="color: #475569; font-size: 13px; margin-bottom: 12px; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 600;">Your Verification Code</p>
            <h2 style="color: #159A8F; font-size: 42px; margin: 0; letter-spacing: 8px; font-weight: 800;">${otp}</h2>
        </div>
        
        <p style="color: #64748b; font-size: 14px; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 24px; line-height: 1.5;">
            If you didn't request this code, you can safely ignore this email. Someone else might have typed your email address by mistake. The code will expire shortly.
        </p>
        
        <div style="margin-top: 40px; text-align: center;">
            <p style="color: #94a3b8; font-size: 12px;">&copy; ${new Date().getFullYear()} Merida App. All rights reserved.</p>
        </div>
    </div>
</div>
`
