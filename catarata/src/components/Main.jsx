import React from 'react'
import { Card } from '@/components/ui/card'
import Catarata from '@/img/catarata.jpg'

function Main() {
    return (
        <div className='m-0 p-0'>
            <Card className='m-0 p-0 border-0 rounded-none'>
                <div className='relative'>
                    <img src={Catarata} alt="Catarata El Encanto" className='w-full h-auto' />
                    <h1 className='absolute top-36 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-8xl font-bold font-sans text-center text-white drop-shadow-2xl whitespace-nowrap'>Catarata El Encanto</h1>
                </div>
            </Card>
        </div>
    )
}

export default Main