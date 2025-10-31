let MainContent = ()=>{
    return(
        <>
            <div className=" w-100vh bg-blue-50 relative">
                <img className="w-full" src="https://images.unsplash.com/photo-1461088945293-0c17689e48ac?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171" alt="" />
                <div className="absolute z-2 top-0 left-0 right-0 bottom-0 bg-linear-55 from-transparent-200 to-blue-100"></div>
                <div className=" z-3 w-[60%] absolute top-60 left-100">
                    <h1 className=" text-blue-800 font-black top-50 left-50 text-6xl">"Don't be pushed around by the fears in your mind. Be led by the dreams in your heart"</h1>
                    <button className="bg-blue-800 text-white rounded-2xl px-5 py-3 hover:bg-blue-200 hover:text-black border-none mt-5">Know More!</button>
                </div>
            </div>
        </>
    )
}
export default MainContent;

