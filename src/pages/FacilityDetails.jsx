
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  MapPin,
  Clock,
  CheckCircle,
} from 'lucide-react'

import { facilities } from '../data/facilities'

const facilityImages = {
  1: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200',
  2: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200',
  3: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200',
  4: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=1200',
  5: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200',
  6: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200',
  7: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200',
  8: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200',
}

function FacilityDetails() {
  const { id } = useParams()

  const facility = facilities.find(
    (item) => item.id === Number(id)
  )

  if (!facility) {
    return (
      <main className="min-h-screen bg-[#F5F0E5] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#174638] mb-3">
            Facility Not Found
          </h1>

          <p className="text-gray-600 mb-6">
            Sorry, we could not find this facility.
          </p>

          <Link
            to="/facilities"
            className="bg-[#174638] text-white px-6 py-3 rounded-lg"
          >
            Back to Facilities
          </Link>
        </div>
      </main>
    )
  }

  const Icon = facility.icon

  return (
    <main className="min-h-screen bg-[#F5F0E5]">

      {/* Header */}
      <section className="bg-[#174638] text-white px-6 py-12">
        <div className="max-w-7xl mx-auto">

          <Link
            to="/facilities"
            className="inline-flex items-center gap-2 text-yellow-300 mb-8 hover:underline"
          >
            <ArrowLeft size={18} />
            Back to Facilities
          </Link>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">

            <div className={`${facility.color} w-20 h-20 rounded-2xl flex items-center justify-center`}>
              <Icon size={40} />
            </div>

            <div>
              <p className="text-yellow-300 font-semibold mb-2">
                {facility.category}
              </p>

              <h1 className="text-3xl md:text-5xl font-bold">
                {facility.name}
              </h1>

              <p className="text-gray-200 mt-3">
                {facility.description}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Facility Image */}
      <section className="max-w-7xl mx-auto px-6 pt-10">
        <img
          src={facilityImages[facility.id]}
          alt={facility.name}
          className="w-full h-64 md:h-96 object-cover rounded-3xl shadow-lg"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
          }}
        />
      </section>

      {/* Details */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Location */}
          <div className="bg-white rounded-2xl p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <MapPin className="text-[#174638]" size={28} />

              <h2 className="text-xl font-bold text-[#174638]">
                Location
              </h2>
            </div>

            <p className="text-gray-600">
              {facility.location}
            </p>
          </div>

          {/* Opening Hours */}
          <div className="bg-white rounded-2xl p-7 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <Clock className="text-[#174638]" size={28} />

              <h2 className="text-xl font-bold text-[#174638]">
                Opening Hours
              </h2>
            </div>

            <p className="text-gray-600">
              {facility.hours}
            </p>
          </div>

        </div>

        {/* Available Services */}
        <div className="bg-white rounded-2xl p-7 shadow-sm mt-8">

          <h2 className="text-2xl font-bold text-[#174638] mb-6">
            Available Services
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            {facility.services.map((service, index) => (
              <div key={index} className="flex items-center gap-3">
                <CheckCircle className="text-green-700" size={20} />

                <span className="text-gray-700">
                  {service}
                </span>
              </div>
            ))}

          </div>
        </div>

        {/* Request Service */}
        <div className="bg-[#E8DCC5] rounded-2xl p-8 mt-8">

          <h2 className="text-2xl font-bold text-[#174638] mb-3">
            Need Assistance?
          </h2>

          <p className="text-gray-700 mb-6">
            Submit a request if you need help with this facility.
          </p>

          <Link
            to="/request-service"
            className="inline-block bg-[#174638] text-white px-7 py-3 rounded-lg font-semibold hover:bg-[#225c4b]"
          >
            Request a Service
          </Link>

        </div>

      </section>
    </main>
  )
}

export default FacilityDetails
