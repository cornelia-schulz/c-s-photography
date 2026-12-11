import Head from 'next/head'
import Navbar from '../components/navbar'
import Layout from '../components/layout'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslation } from '../lib/useTranslation'

export default function Prints() {
  const t = useTranslation()
  return (
    <div page="prints">
      <Head>
        <title>{t.prints.title}</title>
      </Head>
      <h1 className="text-2xl text-center mb-6 mt-6">{t.prints.heading}</h1>
      <div className="grid place-content-center mb-8">
        <Image
          src="https://res.cloudinary.com/cornelia-schulz-photography/image/upload/v1676770737/Cornelia%20Schulz%20Photography/living-room-wall.jpg"
          alt={t.prints.mainImageAlt}
          className="main-image"
          width={980}
          height={550}
        />
      </div>
      <main className="flex flex-col md:flex-row">
        <article className="flex-auto md:w-40 mr-4">
          <h2 className="text-xl text-center m-5">{t.prints.subheading}</h2>
          <p className="mb-3">
            {t.prints.orderText}
            <Link legacyBehavior href="https://www.redbubble.com/people/firzhugh/shop?asc=u&ref=account-nav-dropdown">
              <a className="text-orange hover:underline pl-1 pr-1" target="_blank" rel="noreferrer">
                {t.prints.shopLink}
              </a>
            </Link>
          </p>
          <p className="mb-3">{t.prints.shipping}</p>
          <p className="mb-3">{t.prints.missingBefore}
            <Link legacyBehavior href="/contact"><a className="text-orange hover:underline pl-1 pr-1">{t.prints.missingLink}</a></Link>
            {t.prints.missingAfter}</p>
          
        </article>
        <aside className="grid place-content-center">
          <div>
            <Image
              src="https://res.cloudinary.com/cornelia-schulz-photography/image/upload/v1676773098/Cornelia%20Schulz%20Photography/desk.jpg"
              alt={t.prints.deskImageAlt}
              className="main-image"
              width={500}
              height={265}
            />
          </div>
        </aside>
      </main>
    </div>
  )
}

Prints.getLayout = function getLayout(page) {
  return (
    <Layout>
      <Navbar page="prints" />
      {page}
    </Layout>
  )
}
