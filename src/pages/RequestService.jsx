
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle, ArrowLeft } from 'lucide-react'

import FormField from '../components/FormField'
import { facilities } from '../data/facilities'

function RequestService() {
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    facility: '',
    category: '',
    description: '',
  })

  const [submittedRequest, setSubmittedRequest] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const reference = `CC-${Date.now().toString().slice(-6)}`

    const newRequest = {
      ...formData,
      reference,
      date: new Date().toLocaleString(),
    }

    const existingRequests = JSON.parse(
      localStorage.getItem('campusRequests') || '[]'
    )

    localStorage.setItem(
      'campusRequests',
      JSON.stringify([...existingRequests, newRequest])
    )

    setSubmittedRequest(newRequest)

    setFormData({
      studentName: '',
      email: '',
      facility: '',
      category: '',
      description: '',
    })
  }

  if (submittedRequest) {
    return (
      <main className="min-h-screen bg-[#F5F0E5] flex items-center justify-center px-6 py-16">
        <div className="bg-white max-w-xl w-full rounded-3xl p-8 md:p-12 text-center shadow-lg">

          <CheckCircle size={65} className="text-green-600 mx-auto mb-6" />

          <h1 className="text-3xl font-bold text-[#174638] mb-4">
            Request Submitted!
          </h1>

          <p className="text-gray-600 mb-6">
            Your service request has been received successfully.
          </p>

          <div className="bg-[#F5F0E5] rounded-xl p-5 mb-7">
            <p className="text-sm text-gray-500 mb-2">
              Your Reference Number
            </p>

            <p className="text-2xl font-bold text-[#174638]">
              {submittedRequest.reference}
            </p>
          </div>

          <button
            onClick={() => setSubmittedRequest(null)}
            className="bg-[#174638] text-white px-7 py-3 rounded-lg font-semibold hover:bg-[#225c4b]"
          >
            Submit Another Request
          </button>

          <div className="mt-5">
            <Link to="/" className="text-[#174638] font-semibold hover:underline">
              Return Home
            </Link>
          </div>

        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[#F5F0E5]">

      {/* Header */}
      <section className="bg-[#174638] text-white px-6 py-14">
        <div className="max-w-4xl mx-auto">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-yellow-300 mb-6 hover:underline"
          >
            <ArrowLeft size={18} />
            Back Home
          </Link>

          <p className="text-yellow-300 font-semibold mb-3">
            CAMPUS SUPPORT
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Request a Service
          </h1>

          <p className="text-gray-200 max-w-2xl">
            Complete the form below to request assistance with
            campus facilities and services.
          </p>

        </div>
      </section>

      {/* Form */}
      <section className="max-w-4xl mx-auto px-6 py-12">

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 md:p-10 shadow-sm space-y-6"
        >

          <div>
            <h2 className="text-2xl font-bold text-[#174638] mb-2">
              Your Information
            </h2>

            <p className="text-gray-500 text-sm">
              Please provide accurate information.
            </p>
          </div>

          <FormField
            label="Student Name"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <FormField
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email address"
            required
          />

          <FormField
            label="Select Facility"
            name="facility"
            value={formData.facility}
            onChange={handleChange}
            options={facilities.map((facility) => ({
              label: facility.name,
              value: facility.name,
            }))}
            required
          />

          <FormField
            label="Request Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            options={[
              { label: 'Maintenance', value: 'Maintenance' },
              { label: 'Technical Support', value: 'Technical Support' },
              { label: 'General Enquiry', value: 'General Enquiry' },
              { label: 'Complaint', value: 'Complaint' },
              { label: 'Other', value: 'Other' },
            ]}
            required
          />

          <FormField
            label="Describe Your Request"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Explain the assistance you need..."
            required
          />

          <button
            type="submit"
            className="w-full bg-[#174638] text-white py-4 rounded-xl font-bold hover:bg-[#225c4b] transition"
          >
            Submit Service Request
          </button>

        </form>
      </section>

    </main>
  )
}

export default RequestService
