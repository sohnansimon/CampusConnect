
import { useState } from 'react'
import { Search } from 'lucide-react'
import FacilityCard from '../components/FacilityCard'
import { facilities } from '../data/facilities'

function Facilities() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categories = [
    'All',
    ...new Set(facilities.map((facility) => facility.category)),
  ]

  const filteredFacilities = facilities.filter((facility) => {
    const matchesSearch =
      facility.name.toLowerCase().includes(search.toLowerCase()) ||
      facility.description.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || facility.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <main className="min-h-screen bg-[#F5F0E5]">

      {/* Page Header */}
      <section className="bg-[#174638] text-white px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-yellow-300 font-semibold mb-3">
            CAMPUS DIRECTORY
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Explore Our Facilities
          </h1>

          <p className="text-gray-200 max-w-2xl">
            Discover the services, facilities and spaces available
            to support your campus experience.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="max-w-7xl mx-auto px-6 py-10">

        <div className="bg-white rounded-2xl p-5 shadow-sm mb-8">

          <div className="relative mb-5">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search for a facility..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-gray-200 rounded-xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-[#174638]"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition ${
                  category === item
                    ? 'bg-[#174638] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-[#174638]">
            Available Facilities
          </h2>

          <p className="text-gray-500 text-sm">
            {filteredFacilities.length} facilities found
          </p>
        </div>

        {/* Facility Cards */}
        {filteredFacilities.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredFacilities.map((facility) => (
              <FacilityCard
                key={facility.id}
                facility={facility}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center">
            <h3 className="text-xl font-bold text-[#174638] mb-2">
              No facilities found
            </h3>

            <p className="text-gray-500">
              Try another search term or category.
            </p>
          </div>
        )}

      </section>
    </main>
  )
}

export default Facilities
