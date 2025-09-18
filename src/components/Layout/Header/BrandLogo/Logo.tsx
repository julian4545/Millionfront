import Image from 'next/image'

const Logo: React.FC = () => {
  return (
    <>
      <Image
        src={'https://cdn.millionluxury.com/image-resizing?image=https://static.millionluxury.com/spinfile/Spin/Data/Estate/IMG/733595ac7750469d92325e641b1e6549.svg?v=945'}
        alt='logo'
        width={150}
        height={68}
        unoptimized={true}
        className='dark:hidden'
      />
      <Image
        src={'https://cdn.millionluxury.com/image-resizing?image=https://static.millionluxury.com/spinfile/Spin/Data/Estate/IMG/733595ac7750469d92325e641b1e6549.svg?v=945'}
        alt='logo'
        width={150}
        height={68}
        unoptimized={true}
        className='dark:block hidden'
      />
    </>
  )
}

export default Logo
