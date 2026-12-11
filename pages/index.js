import Image from 'next/image'
import Link from 'next/link'
import Head from 'next/head'
import Navbar from '../components/navbar'
import Layout from '../components/layout'
import { search, mapImageResources } from '../lib/cloudinary'
import { useTranslation } from '../lib/useTranslation'

export async function getStaticProps() {
  const results = await search({
    expression: 'folder="Cornelia Schulz Photography"'
  })
  const { resources } = results
  const images = mapImageResources(resources)
  return {
    props: {
      images
    },
  }
}

export default function Home({ images }) {
  const t = useTranslation()
  return (
    <>
      <Head>
        <title>{t.home.title}</title>
      </Head>
      <h1 className="font-normal sm:leading-[88px] text-[22px] text-center tracking-widest sm:tracking-[19px]">{t.home.headingPrefix} <span className="block text-[32px] sm:text-[42px] tracking-[17px]">Cornelia Schulz</span></h1>
      <section className="grid gap-5 md:grid-cols-2 md:grid-rows-2 mx-3 mt-6 pl-3">
        <div className="relative">
          <Link href="/gallery">
            <div className="relative overflow-hidden h-96">
              <Image
                  src="https://res.cloudinary.com/cornelia-schulz-photography/image/upload/v1676858529/Cornelia%20Schulz%20Photography/castle-hill.jpg"
                  alt={t.home.galleryAlt}
                  className="main-image object-cover"
                  fill
                  sizes="50vw"
                  placeholder="blur"
                  blurDataURL="/images/blur.jpg"
                />
            </div>
          </Link>
          <div className="overlay absolute inset-x-0 inset-y-1/2 h-16 bg-black/50 flex justify-center items-center sm:text-4xl text-3xl">
            <Link className="font-serif hover:text-orange" href="/gallery">
              {t.nav.photographs}
            </Link>
          </div>
        </div>
        <div className="relative">
          <Link href="/about">
          <div className="relative overflow-hidden h-96">
            <Image
              src="https://res.cloudinary.com/cornelia-schulz-photography/image/upload/v1676858529/Cornelia%20Schulz%20Photography/riwaka.jpg"
              alt={t.home.aboutAlt}
              className="main-image object-cover"
              fill
              sizes="50vw"
              placeholder="blur"
              blurDataURL="/images/blur.jpg"
            />
            </div>
          </Link>
          <div className="overlay absolute inset-x-0 inset-y-1/2 h-16 bg-black/50 flex justify-center items-center sm:text-4xl text-3xl">
            <Link className="font-serif hover:text-orange" href="/about">
              {t.nav.about}
            </Link>
          </div>
        </div>
        <div className="relative">
          <Link href="/contact">
          <div className="relative overflow-hidden h-96">
              <Image
                src="https://res.cloudinary.com/cornelia-schulz-photography/image/upload/v1676858529/Cornelia%20Schulz%20Photography/mountain-view.jpg"
                alt={t.home.contactAlt}
                className="main-image object-cover"
                fill
                sizes="50vw"
                placeholder="blur"
                blurDataURL="/images/blur.jpg"
              />
              </div>
          </Link>
          <div className="overlay absolute inset-x-0 inset-y-1/2 h-16 bg-black/50 flex justify-center items-center sm:text-4xl text-3xl">
            <Link className="font-serif hover:text-orange" href="/contact">
              {t.nav.contact}
            </Link>
          </div>
        </div>
        <div className="relative">
          <Link href="/prints">
          <div className="relative overflow-hidden h-96">
              <Image
                src="https://res.cloudinary.com/cornelia-schulz-photography/image/upload/v1676770737/Cornelia%20Schulz%20Photography/living-room-wall.jpg"
                alt={t.home.printsAlt}
                className="main-image object-cover"
                fill
                sizes="50vw"
                placeholder="blur"
                blurDataURL="/images/blur.jpg"
              />
              </div>
          </Link>
          <div className="overlay absolute inset-x-0 inset-y-1/2 h-16 bg-black/50 flex justify-center items-center sm:text-4xl text-3xl">
            <Link className="font-serif hover:text-orange" href="/prints">
              {t.nav.prints}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

Home.getLayout = function getLayout(page) {
  return (
    <Layout>
      <Navbar page="home" />
      {page}
    </Layout>
  )
}