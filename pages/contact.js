import Head from 'next/head'
import Navbar from '../components/navbar'
import Layout from '../components/layout'
import { useState } from 'react'
import { useRouter } from 'next/router'
import { useTranslation } from '../lib/useTranslation'

const emailPattern = /^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i

const fieldKeys = {
  yourname: 'name',
  email: 'email',
  message: 'message',
}

export default function Contact() {
  const t = useTranslation()
  const router = useRouter()
  const [submitting, setSubmitting] = useState(false)
  const [values, setValues] = useState({name: '', email: '', message: ''})
  const [touched, setTouched] = useState({name: false, email: false, message: false})
  const [submitError, setSubmitError] = useState('')

  const fieldErrors = {
    name: values.name.length > 0 ? '' : t.contact.errors.required,
    email: emailPattern.test(values.email) ? '' : t.contact.errors.invalid,
    message: values.message.length > 0 ? '' : t.contact.errors.required,
  }
  const formValid = Object.values(fieldErrors).every(fieldError => fieldError === '')
  const validationMessage = Object.keys(fieldErrors)
    .filter(fieldName => touched[fieldName] && fieldErrors[fieldName])
    .map(fieldName => t.contact.fields[fieldName] + ' ' + fieldErrors[fieldName])
    .join(' ')
  const error = submitError || validationMessage

  const validateInputField = (e) => {
    const fieldName = fieldKeys[e.target.name]
    setTouched(previous => ({...previous, [fieldName]: true}))
  }

  const handleUserInput = (e) => {
    const fieldName = fieldKeys[e.target.name]
    const value = e.target.value
    setValues(previous => ({...previous, [fieldName]: value}))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')
    try {
      // Netlify only accepts submissions POSTed to a static file containing the form definition
      const response = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(e.target)).toString(),
      })
      if (!response.ok) throw new Error(`Form submission failed: ${response.status}`)
      router.push('/success')
    } catch {
      setSubmitError(t.contact.errors.submit)
      setSubmitting(false)
    }
  }

    return (
    <div page="contact">
      <Head>
        <title>{t.contact.title}</title>
      </Head>
      <h1 className="text-2xl text-center mb-6 mt-6">{t.contact.heading}</h1>
      <p className="text-center text-lg">{t.contact.intro}</p>
      <p className="text-center mb-4 text-lg">{t.contact.thanks}</p>
      <div className="text-orange">
        {error}
      </div>
      <form className="max-w-2xl mx-auto" name="contact" method="POST" onSubmit={handleSubmit}>
        <input type="hidden" name="form-name" value="contact" />
        <p className="hidden" aria-hidden="true">
          <label>
            Don&apos;t fill this out if you&apos;re human: <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>
        <p>
          <label htmlFor="yourname" className="mb-2 block">{t.contact.nameLabel}</label>
          <input value={values.name} onChange={handleUserInput} onBlur={validateInputField} type="text" name="yourname" id="yourname" className="w-full mb-4 text-black px-3" required />
        </p>
        <p>
          <label htmlFor="youremail" className="mb-2 block">{t.contact.emailLabel}</label>
          <input value={values.email} onChange={handleUserInput} onBlur={validateInputField} type="email" name="email" id="youremail" className="w-full mb-4 text-black px-3" />
        </p>
        <p>
          <label htmlFor="yourmessage" className="mb-2 block">{t.contact.messageLabel}</label>
          <textarea value={values.message} onChange={handleUserInput} onBlur={validateInputField} name="message" id="yourmessage" rows="6" className="w-full mb-4 text-black px-3"></textarea>
        </p>
        <p className="flex justify-center">
          <button type="submit" className={`${!formValid ? "bg-grey border-2" : "bg-orange hover:bg-dark-orange text-black"} px-4 py-1 rounded font-semibold`} disabled={!formValid || submitting}>{t.contact.send}</button>
        </p>
      </form>
      {/* https://www.npmjs.com/package/react-jotform-embed */}
    </div>
    )
}

Contact.getLayout = function getLayout(page) {
    return (
      <Layout>
        <Navbar page="contact" />
        {page}
      </Layout>
    )
  }