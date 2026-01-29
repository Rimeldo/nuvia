"use client"
import Link from 'next/link'

export default function PrivacyPage(){
  return (
    <main className="min-h-screen max-w-4xl mx-auto p-6">
      <div className="flex items-center space-x-4">
        <img src="/nuvia.png" alt="Nuvia" className="h-14 w-auto" />
        <h1 className="text-2xl font-bold">Privacy Policy</h1>
      </div>

      <section className="mt-6 text-gray-200 space-y-4">
        <p>Our privacy policy explains how we collect and use your data.</p>
        <p>If you have questions, please contact us via the form.</p>
      </section>

      <div className="mt-8">
        <a href="https://docs.google.com/forms/d/e/1FAIpQLSdoBfdWZj-vu5tY2xKBNEQnUwD5A0PE7ampCI5L_h5_IW4RSw/viewform?usp=dialog" target="_blank" rel="noreferrer" className="inline-block bg-amber-300 text-black px-4 py-2 rounded">
          Contact
        </a>
        <Link href='/' className='ml-4 text-white/80'>Home</Link>
      </div>
    </main>
  )
}
