#after clone

You must use a real Gmail SMTP account
Enable App Passwords (not normal password)
This is required for:
Forgot Password email
Reset password link delivery

Create account on Razorpay
Get:
Key ID
Key Secret
Add them in .env
Required for donation/payment flow

cd server 
npm install
npm run start

cd client
npm install
npm run dev


User first creates a Book Fund / Campaign
This generates a unique campaign entry in database

User logs in using:
Email
Password (created during fund/account creation)
JWT token is generated after login

After login/campaign creation:
User gets a shareable campaign link
This link can be shared with anyone
Anyone can open link and donate

User enters email
Backend sends reset link via Nodemailer
Link contains JWT token
User resets password securely

JWT used for authentication
Password reset uses time-limited JWT token
Email links expire after fixed time
Protected routes used for dashboard & campaigns