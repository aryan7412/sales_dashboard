import React from 'react'
import { ChevronDown, Search, TextAlignJustify, Plus } from "lucide-react"

const page = () => {
    return (
        <div>
            <div className='bg-black w-10 h-10 rounded-full text-white font-extrabold flex justify-center text-3xl'>C</div>
            <div className='flex'>
                <p className='font-bold'>Codename.com </p>
                <ChevronDown />
            </div>
            <div className="w-96 h-10 bg-white rounded-full flex items-center px-4 gap-2">
                <Search className="text-gray-400" />
                <input
                    type="text"
                    placeholder='Try searching "insights"'
                    className="w-full h-full outline-none bg-transparent text-sm text-gray-700 placeholder-gray-400"
                />
            </div>
            <div className="flex items-center gap-3 bg-white rounded-full px-3 py-1 shadow-sm w-fit">
                <TextAlignJustify className="w-5 h-5 text-gray-700 cursor-pointer" />

                <img
                    src="/avatar.jpg" // replace with your image
                    alt="profile"
                    className="w-8 h-8 rounded-full object-cover"
                />
            </div>
            <div className='bg-[#d8305a] h-10 w-10 rounded-full text-white justify-center flex items-center'>
                <Plus/>
            </div>
        </div>
    )
}

export default page