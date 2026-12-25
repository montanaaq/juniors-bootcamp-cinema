import type { Metadata } from 'next'

import { SignInForm } from './_components/SignInForm'

export const metadata: Metadata = {
  title: 'Вход в аккаунт'
}

const SignInPage = () => (
  <SignInForm otpsUrl={new URL('/api/v1/otps', process.env.BACKEND_URL).href} />
)

export default SignInPage
