import Contact from '../components/sections/Contact'

export default function ContactPage() {
  return (
    <div className="bg-white pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 pb-2">
        <h1 className="text-3xl font-bold text-slate-900">Contact Us</h1>
        <p className="mt-2 text-slate-500">We're happy to help. Fill out the form or email us directly.</p>
      </div>
      <Contact />
    </div>
  )
}
