
import { Link } from 'react-router-dom'
import { MapPin, Clock, ArrowRight } from 'lucide-react'

function FacilityCard({ facility }) {
  const Icon = facility.icon

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">

      <div className="bg-[#E8DCC5] h-36 flex items-center justify-center">
        <div className={`${facility.color} w-20 h-20 rounded-2xl flex items-center justify-center`}>
          <Icon size={39} />
        </div>
      </div>

      <div className="p-6">

        <span className="inline-block bg-green-50 text-[#174638] text-xs font-bold px-3 py-1.5 rounded-full mb-4">
          {facility.category}
        </span>

        <h3 className="text-xl font-bold text-[#174638] mb-3">
          {facility.name}
        </h3>

        <p className="text-gray-600 text-sm leading-relaxed mb-5">
          {facility.description}
        </p>

        <div className="space-y-3 border-t border-gray-100 pt-5">

          <div className="flex items-center gap-3 text-gray-500 text-sm">
            <MapPin size={17} className="text-blue-500" />
            {facility.location}
          </div>

          <div className="flex items-center gap-3 text-gray-500 text-sm">
            <Clock size={17} className="text-orange-500" />
            {facility.hours}
          </div>

        </div>

        <Link
          to={`/facilities/${facility.id}`}
          className="mt-6 flex items-center justify-center gap-2 w-full bg-[#174638] text-white py-3 rounded-xl font-bold hover:bg-[#225c4b] transition"
        >
          View Details <ArrowRight size={18} />
        </Link>

      </div>
    </div>
  )
}

export default FacilityCard
