
import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden">

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <span className="font-bold text-[#174638]">
          {question}
        </span>

        <span className="text-[#174638] shrink-0">
          {isOpen ? <Minus size={21} /> : <Plus size={21} />}
        </span>
      </button>

      {isOpen && (
        <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
          {answer}
        </div>
      )}

    </div>
  )
}

export default FAQItem
