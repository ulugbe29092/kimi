import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { withAuth } from 'next-auth/middleware'
import createIntlMiddleware from 'next-intl/middleware'

const locales = ['uz', 'en', 'ru']
const defaultLocale = 'uz'

const intlMiddleware = createIntlMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
})

export default withAuth(
  function middleware(req: NextRequest) {
    return intlMiddleware(req)
  },
  {
    callbacks: {
      authorized({ req, token }) {
        if (req.nextUrl.pathname.includes('/login')) return true
        return token !== null
      }
    },
    pages: {
      signIn: '/login'
    }
  }
)

export const config = {
  matcher: ['/((?!api|_next|.*\..*).*)']
}