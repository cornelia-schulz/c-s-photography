import Head from 'next/head'
import Navbar from '../components/navbar'
import Layout from '../components/layout'
import Image from 'next/image'
import { useTranslation } from '../lib/useTranslation'

export default function About() {
  const t = useTranslation()
  return (
    <div page="about">
      <Head>
        <title>{t.about.title}</title>
      </Head>
      <h1 className="text-2xl text-center md:mt-20 mb-6 mt-6">{t.about.heading}</h1>
      <main className="flex flex-col md:mt-12 md:flex-row">
        <article className="flex-auto md:w-40 mr-4 text-lg">
          {t.about.paragraphs.map((paragraph, index) => (
            <p key={index} className="mb-3">
              {paragraph}
            </p>
          ))}
          <p className="mb-3">
            {t.about.followBefore}{" "}
            <a
              className="text-orange hover:underline"
              href="https://instagram.com/corneliaschulzphotography/"
            >
              Instagram
            </a>
            ,{" "}
            <a
              className="text-orange hover:underline"
              href="https://www.facebook.com/pages/Cornelia-Schulz-Photography/117213031666328?ref=hl"
            >
              Facebook
            </a>{" "}
            {t.about.followAnd}{" "}
            <a
              className="text-orange hover:underline"
              href="https://www.flickr.com/photos/cornelia-schulz/"
            >
              Flickr
            </a>
            {t.about.followAfter}
          </p>
          <p className="mb-3">
            {t.about.memberOf}{" "}
            <a
              className="text-orange hover:underline"
              href="https://www.naturefirstphotography.org/"
            >
              Nature First.
            </a>
          </p>
        </article>
        <aside className="grid place-content-center">
          <div className="w-80 h-80">
            <Image
              src="https://res.cloudinary.com/cornelia-schulz-photography/image/upload/v1676927528/Cornelia%20Schulz%20Photography/CS.jpg"
              alt={t.about.imageAlt}
              className="main-image"
              width={320}
              height={320}
            />
          </div>
        </aside>
      </main>
    </div>
  )
}

About.getLayout = function getLayout(page) {
  return (
    <Layout>
      <Navbar page="about" />
      {page}
    </Layout>
  )
}
