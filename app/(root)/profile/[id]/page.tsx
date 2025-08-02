import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import Image from 'next/image';
import React from 'react'


interface ParamsWithSearch {
  params: {
    id: string;
  };
}

const page = async ({params}: ParamsWithSearch) => {
    const { id } = await params;
  return (
    <div className='wrapper page'>
        <Header title='faiazurrahman748@gmail.com' subHeader='Avenire' userImg='/assets/images/dummy.jpg' />
        {/* <Filter/> */}
        <h1 className='text-2xl font-karla'>USER ID : {id}</h1>
        </div>
        
  )
}
export default page

export function Filter(){
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="flex justify-center items-center py-2.5 px-5 gap-5  text-white bg-pink-100 border-black border-2 rounded-2xl text-sm font-semibold hover:text-white hover:bg-pink-100 focus:border-black focus:outline-none focus:ring-2 focus:ring-black active:border-black">
        <Image src='/assets/icons/hamburger.svg' alt='dropdown' width={20} height={20}/>
        <span>Most Recent</span>
        <Image src='/assets/icons/arrow-down.svg' alt='arrowdown' width={20} height={20}/>
        </Button>
        </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <div>
        <DropdownMenuItem className='py-2.5 px-5 flex items-center gap-2.5 text-sm font-semibold text-black hover:!text-white hover:!bg-pink-100'>Most Liked</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem className='py-2.5 px-5 flex items-center gap-2.5 text-sm font-semibold text-black hover:!text-white hover:!bg-pink-100'>Most Recent</DropdownMenuItem>
        
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}