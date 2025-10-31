let Header = ()=>{
    return(
        <>
          <header className="bg-blue-50">
              <div className="flex shadow-md items-center justify-around">
                  <div className="flex items-center">
                    <img className="h-17 rounded-full px-3" src="https://media.istockphoto.com/id/1519666708/photo/king-crown-gold-object-shadow-path.webp?a=1&b=1&s=612x612&w=0&k=20&c=3kWeipxAm0O04E-zQbBSZI2-br6KppFKTSXdiPxocAQ=" alt="" />
                    <h1 className="text-2xl text-blue-400 font-bold hover:text-yellow-600">My Digitaldairy</h1>
                  </div>
                  <ul className="flex text-[18px] cursor-pointer text-blue-400 font-medium justify-between w-[40%]">
                    <li className="hover:text-amber-400">Home</li>
                    <li className="hover:text-amber-400">My Blog</li>
                    <li className="hover:text-amber-400">My Story</li>
                    <li className="hover:text-amber-400">My Life</li>
                    <li className="hover:text-amber-400">Follow Me</li>
                  </ul>
              </div>
          </header>
        </>
    )
}
export default Header;