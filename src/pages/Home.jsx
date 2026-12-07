
import {
  ArrowRight,
  BookOpen,
  HeartPulse,
  Dumbbell,
  Utensils,
  Monitor,
  Home as HomeIcon,
  MapPin,
  Clock,
  GraduationCap,
  Building2,
  Users,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const popularFacilities = [
  {
    name: 'University Library',
    description: 'Access books, research materials and quiet study spaces.',
    icon: BookOpen,
    category: 'Learning',
  },
  {
    name: 'Health Centre',
    description: 'Get medical attention and basic healthcare services.',
    icon: HeartPulse,
    category: 'Healthcare',
  },
  {
    name: 'Sports Complex',
    description: 'Stay active with sports, fitness and recreation.',
    icon: Dumbbell,
    category: 'Sports',
  },
  {
    name: 'Campus Cafeteria',
    description: 'Enjoy affordable meals and refreshments on campus.',
    icon: Utensils,
    category: 'Food',
  },
  {
    name: 'ICT Centre',
    description: 'Use computer facilities and access technology support.',
    icon: Monitor,
    category: 'Technology',
  },
  {
    name: 'Student Hostel',
    description: 'Find accommodation and student housing information.',
    icon: HomeIcon,
    category: 'Accommodation',
  },
]

function Home() {
  return (
    <main className="bg-[#F5F0E5]">

      {/* Hero Section */}
      <section className="bg-[#174638] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <span className="inline-flex items-center gap-2 bg-white/10 text-yellow-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <GraduationCap size={18} />
              Your Campus, Connected
            </span>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Everything You Need,
              <span className="text-yellow-300"> All in One Place.</span>
            </h1>

            <p className="text-gray-200 text-lg leading-relaxed mb-8 max-w-xl">
              Discover campus facilities, access student services and get
              the support you need without the stress.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/facilities"
                className="inline-flex items-center gap-2 bg-yellow-400 text-[#174638] px-7 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
              >
                Explore Facilities <ArrowRight size={19} />
              </Link>

              <Link
                to="/request-service"
                className="inline-flex items-center gap-2 border border-white/40 px-7 py-4 rounded-xl font-semibold hover:bg-white/10 transition"
              >
                Request Support
              </Link>
            </div>

            <div className="flex flex-wrap gap-8 mt-12">
              <div>
                <h3 className="text-3xl font-bold text-yellow-300">8+</h3>
                <p className="text-sm text-gray-300">Campus Facilities</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-yellow-300">5</h3>
                <p className="text-sm text-gray-300">Service Categories</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-yellow-300">24/7</h3>
                <p className="text-sm text-gray-300">Online Access</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-[#E8DCC5] rounded-[2rem] p-5 md:p-8 rotate-2 shadow-2xl">
              <div className="bg-white rounded-2xl p-7 text-[#493629] -rotate-2">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <p className="text-sm text-gray-500">Welcome to</p>
                    <h2 className="text-2xl font-extrabold text-[#174638]">
                      CampusConnect
                    </h2>
                  </div>
                  <div className="bg-green-50 p-3 rounded-xl text-[#174638]">
                    <GraduationCap size={30} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#F5F0E5] p-5 rounded-xl">
                    <BookOpen size={27} className="text-[#174638] mb-3" />
                    <h3 className="font-bold">Library</h3>
                    <p className="text-xs text-gray-500 mt-1">Study & research</p>
                  </div>

                  <div className="bg-[#F5F0E5] p-5 rounded-xl">
                    <HeartPulse size={27} className="text-red-600 mb-3" />
                    <h3 className="font-bold">Health</h3>
                    <p className="text-xs text-gray-500 mt-1">Student wellness</p>
                  </div>

                  <div className="bg-[#F5F0E5] p-5 rounded-xl">
                    <Monitor size={27} className="text-blue-700 mb-3" />
                    <h3 className="font-bold">ICT Centre</h3>
                    <p className="text-xs text-gray-500 mt-1">Technology support</p>
                  </div>

                  <div className="bg-[#F5F0E5] p-5 rounded-xl">
                    <Users size={27} className="text-orange-600 mb-3" />
                    <h3 className="font-bold">Student Life</h3>
                    <p className="text-xs text-gray-500 mt-1">Campus community</p>
                  </div>
                </div>

                <div className="mt-5 bg-[#174638] text-white p-4 rounded-xl flex items-center gap-3">
                  <Building2 size={24} className="text-yellow-300" />
                  <p className="text-sm font-semibold">
                    Your campus experience starts here.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Quick Information */}
      <section className="max-w-7xl mx-auto px-6 -mt-1 py-10">
        <div className="grid sm:grid-cols-3 gap-5">

          <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="bg-green-50 text-[#174638] p-4 rounded-xl">
              <MapPin size={27} />
            </div>
            <div>
              <h3 className="font-bold text-[#174638]">Find Facilities</h3>
              <p className="text-sm text-gray-500">Know where to go</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="bg-yellow-50 text-yellow-700 p-4 rounded-xl">
              <Clock size={27} />
            </div>
            <div>
              <h3 className="font-bold text-[#174638]">Opening Hours</h3>
              <p className="text-sm text-gray-500">Plan your visit</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm flex items-center gap-4">
            <div className="bg-orange-50 text-orange-600 p-4 rounded-xl">
              <Users size={27} />
            </div>
            <div>
              <h3 className="font-bold text-[#174638]">Student Support</h3>
              <p className="text-sm text-gray-500">Get the help you need</p>
            </div>
          </div>

        </div>
      </section>

      {/* Popular Facilities */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <p className="text-sm uppercase tracking-widest font-bold text-orange-600 mb-3">
              Explore Campus
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#174638]">
              Popular Facilities
            </h2>

            <p className="text-gray-600 mt-3 max-w-xl">
              Everything around campus that makes student life easier,
              better and more convenient.
            </p>
          </div>

          <Link
            to="/facilities"
            className="inline-flex items-center gap-2 text-[#174638] font-bold hover:text-orange-600"
          >
            View All Facilities <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularFacilities.map((facility) => {
            const Icon = facility.icon

            return (
              <div
                key={facility.name}
                className="bg-white rounded-2xl p-7 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <div className="bg-green-50 text-[#174638] w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <Icon size={29} />
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  {facility.category}
                </span>

                <h3 className="text-xl font-bold text-[#174638] mt-2 mb-3">
                  {facility.name}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {facility.description}
                </p>

                <Link
                  to="/facilities"
                  className="inline-flex items-center gap-2 text-[#174638] font-bold text-sm hover:text-orange-600"
                >
                  Explore Facility <ArrowRight size={17} />
                </Link>
              </div>
            )
          })}
        </div>

      </section>

      {/* Final Call To Action */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto bg-[#174638] rounded-3xl p-8 md:p-14 text-center text-white">
          <GraduationCap size={45} className="text-yellow-300 mx-auto mb-5" />

          <h2 className="text-3xl md:text-4xl font-extrabold mb-5">
            Need Help With a Campus Service?
          </h2>

          <p className="text-gray-200 max-w-2xl mx-auto mb-8">
            Submit a service request and let the appropriate campus
            department know how they can assist you.
          </p>

          <Link
            to="/request-service"
            className="inline-flex items-center gap-2 bg-yellow-400 text-[#174638] px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
          >
            Submit a Request <ArrowRight size={19} />
          </Link>
        </div>
      </section>

    </main>
  )
}

export default Home
