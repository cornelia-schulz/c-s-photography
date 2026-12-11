import Navbar from '../components/navbar'
import Layout from '../components/layout'
import Head from 'next/head'
import Image from 'next/image'
import { useTranslation } from '../lib/useTranslation'

export default function Success() {
    const t = useTranslation()
    return (
        <div>
          <Head>
            <title>{t.success.title}</title>
          </Head>
          <h1 className="text-center text-4xl my-4">{t.success.heading}</h1>
          <div className="flex justify-center mb-10">
            <Image
              src="https://res.cloudinary.com/cornelia-schulz-photography/image/upload/v1677057980/Cornelia%20Schulz%20Photography/Humpback.jpg"
              alt={t.logoAlt}
              className="main-image"
              width={500}
              height={200}
            />
          </div>
          <p className="text-center text-lg">{t.success.message}</p>
        </div>
    )
}

Success.getLayout = function getLayout(page) {
    return (
      <Layout>
        <Navbar page="success" />
        {page}
      </Layout>
    )
  }