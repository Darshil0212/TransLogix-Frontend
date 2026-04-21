import CommonHero from '@/components/ui/commonHero/CommonHero'
import { Accordians } from '@/components/ui/faq/Accordians'

import SidebarImg from '@/components/ui/faq/SidebarImg'
import FAQImg from "@/public/images/faq.png"

const FAQ = () => {
  return (
    <div>
        <CommonHero image={FAQImg} title={"FAQ"}/>
        <div className='container my-20 mx-auto flex flex-col lg:flex-row gap-9 justify-center items-center lg:justify-start lg:items-start '>
            <SidebarImg/>
            <Accordians/>
        </div>
    </div>
  )
}

export default FAQ