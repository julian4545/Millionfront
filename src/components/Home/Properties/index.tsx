import { Icon } from '@iconify/react'



const Properties: React.FC = () => {
  return (
    <section id="propiedades">
      <div className='container max-w-8xl mx-auto px-5 2xl:px-0'>
        <div className='mb-16 flex flex-col gap-3 '>
          <div className='flex gap-2.5 items-center justify-center'>
            <span>
              <Icon
                icon={'ph:house-simple-fill'}
                width={20}
                height={20}
                className='text-primary'
              />
            </span>
            <p    className='text-base font-semibold text-dark/75 dark:text-white/75'>
              Propiedades
            </p>
          </div>
          <h2 className='text-40 lg:text-52 font-medium text-black dark:text-white text-center tracking-tight leading-11 mb-2'>
              Descubra casas diseñadas con inspiración.
          </h2>
          
        </div>
    
      </div>
    </section>
  )
}

export default Properties
