
import {
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Headphones,
  ArrowRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import FAQItem from '../components/FAQItem'
import { faqs } from '../data/faqs'

function HelpContact() {
  return (
    <main className="min-h-screen bg-[#F5F0E5]">

      <PageHeader
        label="We're Here to Help"
        title="Help & Contact"
        subtitle="Find answers to common questions or contact our campus support team for assistance."
      />

      {/* Contact Cards */}
      <section className="max-w-7xl mx-auto px-6 py-14">

        <div className="text-center mb-10">
          <p className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-3">
            Get in Touch
          </p>

          <h2 className="text-3xl font-extrabold text-[#174638]">
            Contact Our Support Team
          </h2>

          <p className="text-gray-600 mt-3">
            Choose a contact method that works best for you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

          <div className="bg-white rounded-2xl p-7 shadow-sm text-center">
            <div className="bg-green-50 text-[#174638] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Mail size={30} />
            </div>

            <h3 className="text-xl font-bold text-[#174638] mb-3">
              Email Support
            </h3>

            <p className="text-gray-500 text-sm mb-4">
              Send us your questions or concerns.
            </p>

            <a
              href="mailto:support@campusconnect.edu"
              className="text-[#174638] font-bold hover:text-orange-600"
            >
              support@campusconnect.edu
            </a>
          </div>

          <div className="bg-white rounded-2xl p-7 shadow-sm text-center">
            <div className="bg-yellow-50 text-yellow-700 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Phone size={30} />
            </div>

            <h3 className="text-xl font-bold text-[#174638] mb-3">
              Phone Support
            </h3>

            <p className="text-gray-500 text-sm mb-4">
              Speak with our campus support team.
            </p>

            <a
              href="tel:+2348000000000"
              className="text-[#174638] font-bold hover:text-orange-600"
            >
              +234 800 000 0000
            </a>
          </div>

          <div className="bg-white rounded-2xl p-7 shadow-sm text-center">
            <div className="bg-orange-50 text-orange-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <MapPin size={30} />
            </div>

            <h3 className="text-xl font-bold text-[#174638] mb-3">
              Visit Us
            </h3>

            <p className="text-gray-500 text-sm mb-4">
              Visit the campus administration office.
            </p>

            <span className="text-[#174638] font-bold">
              Campus Administration Office
            </span>
          </div>

        </div>
      </section>

      {/* FAQs */}
      <section className="max-w-4xl mx-auto px-6 py-14">

        <div className="text-center mb-10">
          <div className="bg-green-50 text-[#174638] w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <MessageCircle size={30} />
          </div>

          <p className="text-orange-600 font-bold uppercase tracking-widest text-sm mb-3">
            Frequently Asked Questions
          </p>

          <h2 className="text-3xl font-extrabold text-[#174638]">
            How Can We Help You?
          </h2>

          <p className="text-gray-600 mt-3">
            Find quick answers to common campus service questions.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <FAQItem
              key={faq.id}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>

      </section>

      {/* Support CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto bg-[#174638] rounded-3xl p-8 md:p-12 text-center text-white">

          <Headphones size={45} className="text-yellow-300 mx-auto mb-5" />

          <h2 className="text-3xl font-extrabold mb-4">
            Still Need Assistance?
          </h2>

          <p className="text-gray-200 max-w-xl mx-auto mb-8">
            Submit a service request and let the appropriate campus
            department know how they can assist you.
          </p>

          <Link
            to="/request-service"
            className="inline-flex items-center gap-2 bg-yellow-400 text-[#174638] px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
          >
            Request Support <ArrowRight size={19} />
          </Link>

        </div>
      </section>

    </main>
  )
}

export default HelpContact
