export const IdMaleCard = ({ name, gender, email, studentCode }) => {
    return (

    <div className="relative w-100 h-62.5 bg-linear-to-br from-[#aeece7] to-[#86dcd3] rounded-2xl p-6 shadow-xl border border-white/30 overflow-hidden font-sans m-4">
      
      {/* Background Decorative Rings (The "Swirls" from the image) */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {[...Array(10)].map((_, i) => (
            <circle key={i} cx="40" cy="80" r={20 + i * 15} fill="none" stroke="white" strokeWidth="1" />
          ))}
        </svg>
      </div>

      <div className="relative z-10 flex flex-col h-full justify-between">
        {/* Header Section */}
        <div>
          <h1 className="text-3xl font-black tracking-widest text-[#2d7a73] leading-none uppercase">
            Student
          </h1>
          <div className="h-0.5 bg-[#2d7a73] w-full my-1 opacity-50"></div>
          <p className="text-[10px] font-bold tracking-[0.3em] text-[#2d7a73] uppercase text-center">
            Identity Card
          </p>
        </div>

        {/* Middle Content Section */}
        <div className="flex flex-row justify-between items-end mt-2">
          
          {/* Left Side: Details */}
          <div className="flex flex-col gap-3">
            <div>
              <p className="text-[9px] font-bold text-[#2d7a73] uppercase">Studies at</p>
              <p className="text-xs font-bold text-gray-800 leading-tight">Pinecone academy
                
              </p>
            </div>
            <div>
              <p className="text-[9px] font-bold text-[#2d7a73] uppercase">Name</p>
              <p className="text-sm font-extrabold text-gray-900 uppercase leading-tight">{name}</p>
            </div>
            <div>
              <p className="text-[9px] font-bold text-[#2d7a73] uppercase">Email</p>
              <p className="text-[10px] font-medium text-gray-700">{email}</p>
            </div>
          </div>

          {/* Right Side: Photo and Code */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-32 bg-[#3abef9] border-2 border-white rounded shadow-md overflow-hidden flex items-center justify-center">
               {/* Default Male Avatar */}
               <img 
                src="https://www.citypng.com/public/uploads/preview/download-black-male-user-profile-icon-png-701751695035033bwdeymrpov.png" 
                alt="Profile" 
                className="w-full h-full object-cover"
               />
            </div>
            <p className="mt-2 font-mono text-xs font-bold tracking-widest text-gray-800">
              {studentCode}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};