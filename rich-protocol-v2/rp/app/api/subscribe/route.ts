import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: Request) {
  try {
    const { email } = await req.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email address provided.' }, { status: 400 })
    }

    // Generate a secure ethereal testing account on the fly for localhost debugging
    const testAccount = await nodemailer.createTestAccount()

    const transporter = nodemailer.createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: testAccount.smtp.secure,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    })

    const info = await transporter.sendMail({
      from: '"Rich Protocol AI" <system@richprotocol.com>',
      to: email,
      subject: 'System Access Granted - Rich Protocol',
      text: 'Your email has been securely registered to the Rich Protocol network.',
      html: `
        <div style="font-family: monospace; background: #000; color: #fff; padding: 40px; border: 1px solid #FFD700;">
          <h2 style="color: #FFD700;">ACCESS VERIFIED</h2>
          <p>Operator ${email}, your network node has been established.</p>
          <p>Await further transmission.</p>
          <hr style="border-color: #333;" />
          <p style="color: #666; font-size: 10px;">RICH PROTOCOL SYSTEM</p>
        </div>
      `,
    })

    const etherealUrl = nodemailer.getTestMessageUrl(info)
    console.log('[System.Email] Dispatch successful! View message here: %s', etherealUrl)

    return NextResponse.json({
      success: true,
      data: {
        message: 'Network access verified. Check your inbox.',
        url: etherealUrl, 
        timestamp: new Date().toISOString()
      }
    }, { status: 200 })

  } catch (error) {
    console.error('[API Error] Subscribe route failed:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
