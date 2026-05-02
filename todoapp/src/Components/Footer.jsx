import React from 'react'

function Footer() {
  const year=new Date().getFullYear();
  return (
    <>
    <footer className='text-center text-gray-500 mt-10'>
      <p>Copyright &copy; {year}</p>
    </footer>
    </>
  )
}

export default Footer