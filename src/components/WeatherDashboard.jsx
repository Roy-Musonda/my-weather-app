const WeatherDashboard = ({ children }) => {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-[2.5rem] border border-white/20 shadow-2xl p-6 w-full max-w-md aspect-[9/19.5] relative overflow-hidden flex flex-col">
      {children}
    </div>
  )
}

export default WeatherDashboard