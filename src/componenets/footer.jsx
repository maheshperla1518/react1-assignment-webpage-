let Footer = ()=>{
    return(
        <>
            <footer className="bg-blue-50">
                <div className=" p-5">
                    <h1 className="text-blue-500 font-semibold text-4xl">Join our mailing list</h1>
                    <div className="flex w-full items-center mt-6">
                        <input className="w-[80%] text-xl px-5 py-3 focus:outline-none border-2 rounded-tl-xl focus:ring-4 focus:ring-blue-100 rounded-bl-xl border-blue-400" type="text" placeholder="Enter your mail here*" />
                        <button className="bg-blue-800 w-[20%] text-xl text-white px-5 py-3 border-2 border-blue-800 rounded-tr-xl rounded-br-xl hover:bg-blue-300 hover:border-blue-300">Subscribe Now</button>
                    </div>
                    <div className="text-xl mt-4 mb-5">
                        <p>☎️: 123457-45860-7894840</p>
                        <p>📧: mahesh123@gmail.com</p>
                    </div>
                </div>
            </footer>
        </>
    )
}
export default Footer;