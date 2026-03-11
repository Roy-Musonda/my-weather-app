const WeatherBackground = () => {
  return (
    <div 
  className="fixed inset-0 bg-cover bg-center -z-10" 
  style={{ backgroundImage: "url('/src/assets/lofi_bg1.jpg')" }}
>
  <div className="absolute inset-0 bg-black/20" />
</div>

  )
}

export default WeatherBackground