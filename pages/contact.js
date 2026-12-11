import Head from 'next/head'
import Navbar from '../components/navbar'
import Layout from '../components/layout'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { useTranslation } from '../lib/useTranslation'

export default function Contact() {
  const t = useTranslation()
  const router = useRouter()
  const [formValid, setFormValid] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [formErrors, setFormErrors] = useState({name: '', email: '', message: ''})
  const [error, setError] = useState('')
  const [nameValid, setNameValid] = useState(false)
  const [emailValid, setEmailValid] = useState(false)
  const [messageValid, setMessageValid] = useState(false)

  useEffect(() => {
    validateForm()
  }, [nameValid, emailValid, messageValid])

  const validateField = (fieldName, value) => {
    let fieldValidationErrors = formErrors
    let isNameValid = nameValid
    let isEmailValid = emailValid
    let isMessageValid = messageValid

    switch(fieldName) {
      case 'yourname':
        isNameValid = value.length > 0
        fieldValidationErrors.name = isNameValid ? '' : t.contact.errors.required
        break
      case 'email':
        isEmailValid =  value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i)
        fieldValidationErrors.email = isEmailValid ? '' : t.contact.errors.invalid
        break
      case 'message':
        isMessageValid = value.length > 0
        fieldValidationErrors.message = isMessageValid ? '' : t.contact.errors.required
        break
      default:
        break
    }
    setFormErrors(fieldValidationErrors)
    setNameValid(isNameValid)
    setEmailValid(isEmailValid)
    setMessageValid(isMessageValid)
  }

  const validateForm = () => {
    setFormValid(nameValid && Array.isArray(emailValid) && messageValid)
  }

  const validateInputField = (e) => {
    const name = e.target.name
    const value = e.target.value
    validateField(name, value)
    validateForm()
    setErrorMessage()
  }

  const handleUserInput = (e) => {
    const name = e.target.name
    const value = e.target.value
    if (name === 'yourname') setName(value)
    if (name === 'email') setEmail(value)
    if (name === 'message') setMessage(value)
    validateField()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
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
      setError(t.contact.errors.submit)
      setSubmitting(false)
    }
  }

  const setErrorMessage = () => {
    setError('')
    let currentMessage = ''
    {Object.keys(formErrors).map((fieldName, i) => {
      if(formErrors[fieldName].length > 0){
        currentMessage = currentMessage + t.contact.fields[fieldName] + ' ' + formErrors[fieldName] + ' '
        setError(currentMessage)
      }
    })}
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
          <input value={name} onChange={handleUserInput} onBlur={validateInputField} type="text" name="yourname" id="yourname" className="w-full mb-4 text-black px-3" required />
        </p>
        <p>
          <label htmlFor="youremail" className="mb-2 block">{t.contact.emailLabel}</label>
          <input value={email} onChange={handleUserInput} onBlur={validateInputField} type="email" name="email" id="youremail" className="w-full mb-4 text-black px-3" />
        </p>
        <p>
          <label htmlFor="yourmessage" className="mb-2 block">{t.contact.messageLabel}</label>
          <textarea value={message} onChange={handleUserInput} onBlur={validateInputField} name="message" id="yourmessage" rows="6" className="w-full mb-4 text-black px-3"></textarea>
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