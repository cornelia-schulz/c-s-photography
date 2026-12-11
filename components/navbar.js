import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useTranslation } from '../lib/useTranslation'

export default function Navbar({page}) {
  const t = useTranslation()
  const { locale, pathname, query, asPath } = useRouter()
  const otherLocale = locale === 'de' ? 'en' : 'de'

  const menuItems = [
    {
      key: 'home',
      link: '/'
    },
    {
      key: 'photographs',
      link: '/gallery'
    },
    {
      key: 'about',
      link: '/about'
    },
    {
      key: 'prints',
      link: '/prints'
    },
    {
      key: 'contact',
      link: '/contact'
    }
  ]
  const [menuShow, setMenuShow] = useState(false)

  return (
    <nav className="w-full">
      <div className="flex flex-col items-center">
        <Link className="relative h-[100px] sm:h-[64px] w-[330px] sm:w-[192px]" href="/">
          <Image
            src="/images/CS_photgraphy_transparent-white.png"
            alt={t.logoAlt}
            className="w-full"
            fill
            sizes="(max-width: 768px) 100vw,
                   (max-width: 1200px) 50vw)"
            priority
          />
        </Link>
        <button
         className="sm:hidden text-center font-serif text-xl mt-2"
         onClick={() => {
            setMenuShow(!menuShow)
          }}>{t.nav.menu}</button>
        <ul
          className={`${menuShow ? "h-auto" : "invisible h-0"} sm:mr-8 mt-2 peer-checked:h-auto sm:h-auto w-full sm:visible sm:w-auto sm:flex flex-col sm:flex-row items-center justify-center pb-5`}
        >
          {menuItems && menuItems.map((menuItem) => (
            <li key={menuItem.key} className="py-2 sm-py-5 px-3 text-center">
              <Link
                className={`w-full no-underline sm:w-auto sm:text-lg hover:text-orange hover:underline ${page.toLowerCase() === menuItem.key ? "text-orange" : "text-white"}`}
                href={menuItem.link}
                aria-current="page"
                onClick={() => {
                  setMenuShow(!menuShow)
                }}
              >
                {t.nav[menuItem.key]}
              </Link>
            </li>
          ))}
          <li className="py-2 sm-py-5 px-3 text-center">
            <Link
              className="w-full no-underline sm:w-auto sm:text-lg text-white hover:text-orange hover:underline"
              href={{ pathname, query }}
              as={asPath}
              locale={otherLocale}
              lang={otherLocale}
              aria-label={t.nav.switchLanguageLabel}
              onClick={() => {
                document.cookie = `NEXT_LOCALE=${otherLocale}; path=/; max-age=31536000; SameSite=Lax`
                setMenuShow(false)
              }}
            >
              {t.nav.switchLanguage}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
