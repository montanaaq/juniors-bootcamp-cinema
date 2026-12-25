'use client'

import { Logo } from '@/components/shared'
import { useOtpAuth } from '@/contexts/user/useOtpAuth'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { OtpCodeStep } from './OtpCodeStep'
import { PhoneStep } from './PhoneStep'

interface SignInFormProps {
  otpsUrl: string
}

export const SignInForm = ({ otpsUrl }: SignInFormProps) => {
  const router = useRouter()
  const { step, retryDelay, requestOtp, resendOtp, verifyCode, backToPhone, otpMutation } =
    useOtpAuth()

  const onVerify = async (code: number) => {
    const result = await verifyCode(code)
    if (result.success) router.push('/profile')
    return result
  }

  return (
    <section className="mx-auto flex flex-col items-center justify-center max-w-xs h-[calc(100vh-var(--header-height)-8rem)] gap-12">
      <Link href="/">
        <Logo />
      </Link>
      {step === 1 ? (
        <PhoneStep onSubmit={requestOtp} isLoading={otpMutation.isLoading} />
      ) : (
        <OtpCodeStep
          otpsUrl={otpsUrl}
          retryDelay={retryDelay}
          onVerify={onVerify}
          resendOtp={resendOtp}
          onBack={backToPhone}
          isLoading={false}
        />
      )}
    </section>
  )
}
