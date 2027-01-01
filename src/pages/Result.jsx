import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from "motion/react"
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const Result = () => {
  const [image, setImage] = useState(assets.sample_img_1)
  const [isImageLoaded, setIsImageLoaded] = useState(false)
  const [loading, setLoading] = useState(false)
  const [input, setInput] = useState('')

  const { user, setShowLogin, credit, setCredit, creditUsed, setCreditUsed } = useContext(AppContext)
  const navigate = useNavigate()

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    if (!user) {
      setShowLogin(true)
      return
    }

    if (credit <= 0) {
      alert('No credits left! Redirecting to pricing page.')
      navigate('/buy')
      return
    }

    setLoading(true)
    setIsImageLoaded(false)

    // Frontend-only simulation (1.5s loading + deducts 1 credit)
    setTimeout(() => {
      setImage(Math.random() > 0.5 ? assets.sample_img_1 : assets.sample_img_2)
      setCredit((prev) => prev - 1)
      setCreditUsed((prev) => prev + 1)
      setIsImageLoaded(true)
      setLoading(false)
    }, 1500)
  }

  return (
    <motion.form
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={onSubmitHandler}
      className='flex flex-col min-h-[90vh] justify-center items-center'
    >
      {/* Live Credits Status */}
      {user && (
        <div className='flex gap-4 mb-6 text-sm'>
          <span className='bg-blue-100 text-gray-700 px-4 py-1.5 rounded-full font-medium'>
            Credits left: {credit}
          </span>
          <span className='bg-orange-100 text-gray-700 px-4 py-1.5 rounded-full font-medium'>
            Credits used: {creditUsed}
          </span>
        </div>
      )}

      <div>
        <div className='relative'>
          <img src={image} alt="Generated" className='max-w-sm rounded' />
          <span
            className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${
              loading ? 'w-full transition-all duration-1500' : 'w-0'
            }`}
          />
        </div>
        <p className={!loading ? 'hidden' : ''}>Loading.....</p>
      </div>

      {!isImageLoaded && (
        <div className='flex w-full max-w-xl bg-neutral-500 text-white text-sm p-0.5 mt-10 rounded-full'>
          <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            type="text"
            placeholder='Describe what you want to generate'
            className='flex-1 bg-transparent outline-none ml-8 max-sm:w-20 placeholder-color'
          />
          <button
            type='submit'
            className='bg-zinc-900 px-10 sm:px-16 py-3 rounded-full cursor-pointer'
          >
            Generate
          </button>
        </div>
      )}

      {isImageLoaded && (
        <div className='flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full'>
          <p
            onClick={() => {
              setIsImageLoaded(false)
              setInput('')
            }}
            className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer'
          >
            Generate Another
          </p>
          <a
            href={image}
            download
            className='bg-zinc-900 px-10 py-3 rounded-full cursor-pointer'
          >
            Download
          </a>
        </div>
      )}
    </motion.form>
  )
}

export default Result