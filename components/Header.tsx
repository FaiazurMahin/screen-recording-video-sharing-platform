import { Filter } from "@/app/(root)/profile/[id]/page"
import Image from "next/image"
import Link from "next/link"

const Header = ({title, subHeader, userImg}: SharedHeaderProps) => {
  return (
    <header className="header">
        <section className="header-container">
            <div className="details">
                    {userImg && (
                    <Image src={userImg} alt="User" width={50} height={50} className="rounded-full" />)}
                    <article>
                        <p>{title}</p>
                        <h1>{subHeader}</h1>
                    </article>
            </div>
            <aside>
                   <Link href='/upload'>
                   <Image src='/assets/icons/upload.svg' alt="upload" height={16} width={16}/>
                   <span>Upload a video</span>
                   </Link>     
                   <div className="record">
                    <button className="primary-btn">
                        <Image src="/assets/icons/record.svg" alt="record" width={16} height={16}/>
                        <span>Record a video</span>
                    </button>
                   </div>
            </aside>
        </section>

        <section className="search-filter">
            <div className="search">
                <input
                type="text"
                placeholder="Search for videos, tags, folders..."
                />
                <Image src='/assets/icons/search.svg' alt="search" width={20} height={20}/>
            </div>
            <Filter/>
        </section>
    </header>
  )
}

export default Header